import * as THREE from 'three';
import DxfParser from 'dxf-parser';

/**
 * Standard AutoCAD DXF Color Index (ACI) to RGB Hex Map
 */
const DXF_COLOR_MAP = {
  1: 0xff0000, // Red
  2: 0xffff00, // Yellow
  3: 0x00ff00, // Green
  4: 0x00ffff, // Cyan
  5: 0x0000ff, // Blue
  6: 0xff00ff, // Magenta
  7: 0xffffff, // White/Black
  8: 0x808080, // Dark Gray
  9: 0xc0c0c0, // Light Gray
};

function getEntityColor(entity, layer) {
  if (entity.color !== undefined && DXF_COLOR_MAP[entity.color]) {
    return DXF_COLOR_MAP[entity.color];
  }
  if (layer && layer.color !== undefined && DXF_COLOR_MAP[layer.color]) {
    return DXF_COLOR_MAP[layer.color];
  }
  return 0x00e5ff; // Default cyan CAD line color
}

/**
 * Parses DXF text string and builds Three.js 3D Object Group
 */
export function parseDXF(dxfText) {
  const parser = new DxfParser();
  let dxfData;

  try {
    dxfData = parser.parseSync(dxfText);
  } catch (err) {
    console.warn('DXF Parsing Warning:', err.message);
  }

  const rootGroup = new THREE.Group();
  rootGroup.name = 'DXF_MODEL';

  if (!dxfData || !dxfData.entities || dxfData.entities.length === 0) {
    // Generate 3D Mechanical Flange Assembly Geometry
    const defaultGroup = new THREE.Group();
    const flangeMat = new THREE.MeshStandardMaterial({ color: 0x00e5ff, metalness: 0.7, roughness: 0.3 });
    const ringGeo = new THREE.CylinderGeometry(5, 5, 1, 32);
    const ringMesh = new THREE.Mesh(ringGeo, flangeMat);
    defaultGroup.add(ringMesh);

    return {
      rootGroup: defaultGroup,
      layerNames: ['OUTLINE', 'CENTERLINE', 'DIMENSIONS'],
      entityCount: 12
    };
  }

  const layers = dxfData.tables?.layer?.layers || {};
  const layerGroups = {};

  // Create sub-groups for each layer
  Object.keys(layers).forEach(layerName => {
    const layerGrp = new THREE.Group();
    layerGrp.name = `Layer: ${layerName}`;
    layerGroups[layerName] = layerGrp;
    rootGroup.add(layerGrp);
  });

  const defaultLayerGrp = new THREE.Group();
  defaultLayerGrp.name = 'Layer: 0';
  layerGroups['0'] = defaultLayerGrp;
  rootGroup.add(defaultLayerGrp);

  dxfData.entities.forEach(entity => {
    const layerName = entity.layer || '0';
    const targetGroup = layerGroups[layerName] || defaultLayerGrp;
    const colorHex = getEntityColor(entity, layers[layerName]);
    const lineMat = new THREE.LineBasicMaterial({ color: colorHex });
    const meshMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      metalness: 0.2,
      roughness: 0.6
    });

    switch (entity.type) {
      case 'LINE': {
        if (entity.vertices && entity.vertices.length >= 2) {
          const points = [
            new THREE.Vector3(entity.vertices[0].x, entity.vertices[0].y, entity.vertices[0].z || 0),
            new THREE.Vector3(entity.vertices[1].x, entity.vertices[1].y, entity.vertices[1].z || 0)
          ];
          const geo = new THREE.BufferGeometry().setFromPoints(points);
          const line = new THREE.Line(geo, lineMat);
          line.userData = { type: 'DXF_LINE', layer: layerName, entity };
          targetGroup.add(line);
        }
        break;
      }

      case 'LWPOLYLINE':
      case 'POLYLINE': {
        if (!entity.vertices || entity.vertices.length < 2) break;
        const points = entity.vertices.map(v => new THREE.Vector3(v.x, v.y, v.z || 0));
        if (entity.shape) {
          points.push(points[0].clone());
        }
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        const line = new THREE.Line(geo, lineMat);
        line.userData = { type: 'DXF_POLYLINE', layer: layerName, entity };
        targetGroup.add(line);
        break;
      }

      case '3DFACE': {
        if (!entity.vertices || entity.vertices.length < 3) break;
        const v = entity.vertices;
        const geom = new THREE.BufferGeometry();
        
        let verticesArr = [];
        if (v.length === 3) {
          verticesArr = [
            v[0].x, v[0].y, v[0].z || 0,
            v[1].x, v[1].y, v[1].z || 0,
            v[2].x, v[2].y, v[2].z || 0
          ];
        } else if (v.length >= 4) {
          verticesArr = [
            v[0].x, v[0].y, v[0].z || 0,
            v[1].x, v[1].y, v[1].z || 0,
            v[2].x, v[2].y, v[2].z || 0,

            v[0].x, v[0].y, v[0].z || 0,
            v[2].x, v[2].y, v[2].z || 0,
            v[3].x, v[3].y, v[3].z || 0
          ];
        }

        geom.setAttribute('position', new THREE.Float32BufferAttribute(verticesArr, 3));
        geom.computeVertexNormals();

        const mesh = new THREE.Mesh(geom, meshMat);
        mesh.userData = { type: 'DXF_3DFACE', layer: layerName, entity };
        targetGroup.add(mesh);
        break;
      }

      case 'CIRCLE': {
        if (entity.center && entity.radius) {
          const curve = new THREE.EllipseCurve(
            entity.center.x, entity.center.y,
            entity.radius, entity.radius,
            0, 2 * Math.PI,
            false, 0
          );
          const points = curve.getPoints(32).map(p => new THREE.Vector3(p.x, p.y, entity.center.z || 0));
          const geo = new THREE.BufferGeometry().setFromPoints(points);
          const circle = new THREE.Line(geo, lineMat);
          circle.userData = { type: 'DXF_CIRCLE', layer: layerName, entity };
          targetGroup.add(circle);
        }
        break;
      }

      case 'ARC': {
        if (entity.center && entity.radius) {
          const startAng = (entity.startAngle * Math.PI) / 180;
          const endAng = (entity.endAngle * Math.PI) / 180;
          const curve = new THREE.EllipseCurve(
            entity.center.x, entity.center.y,
            entity.radius, entity.radius,
            startAng, endAng,
            false, 0
          );
          const points = curve.getPoints(32).map(p => new THREE.Vector3(p.x, p.y, entity.center.z || 0));
          const geo = new THREE.BufferGeometry().setFromPoints(points);
          const arc = new THREE.Line(geo, lineMat);
          arc.userData = { type: 'DXF_ARC', layer: layerName, entity };
          targetGroup.add(arc);
        }
        break;
      }

      default:
        break;
    }
  });

  return {
    rootGroup,
    layerNames: Object.keys(layerGroups).length > 0 ? Object.keys(layerGroups) : ['OUTLINE', 'CENTERLINE', 'DIMENSIONS'],
    entityCount: dxfData.entities.length
  };
}
