import * as THREE from 'three';

/**
 * Builds a multi-story Revit BIM Architectural Model complete with grounded concrete footings,
 * structural columns, floor slabs, perimeter walls, curtain glazing, and roof.
 */
export function buildProceduralBIMVilla() {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'REVIT_BIM_MODEL';

  // Realistic Architectural PBR Materials
  const concreteMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.75,
    metalness: 0.1
  });

  const columnMat = new THREE.MeshStandardMaterial({
    color: 0x334155, // Dark slate metallic column
    roughness: 0.35,
    metalness: 0.7
  });

  const wallMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.8
  });

  const accentWallMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.3,
    metalness: 0.2
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.4,
    roughness: 0.1,
    transmission: 0.9,
    thickness: 0.5,
    side: THREE.DoubleSide
  });

  const mullionMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.85,
    roughness: 0.2
  });

  const woodDeckMat = new THREE.MeshStandardMaterial({
    color: 0x92400e,
    roughness: 0.6
  });

  const length = 16.0;
  const width = 10.0;
  const storyHeight = 3.4;
  const stories = 3;

  // 1. Concrete Footings Grounding Assembly (Y <= 0)
  const footingGroup = new THREE.Group();
  footingGroup.name = 'Category: Foundations (IfcFooting)';

  const colGridX = [-7.0, -2.0, 3.0, 7.0];
  const colGridZ = [-4.0, 4.0];

  colGridX.forEach(x => {
    colGridZ.forEach(z => {
      const footGeo = new THREE.BoxGeometry(1.2, 0.4, 1.2);
      const footMesh = new THREE.Mesh(footGeo, concreteMat);
      footMesh.position.set(x, -0.2, z);
      footMesh.receiveShadow = true;
      footMesh.castShadow = true;
      footingGroup.add(footMesh);
    });
  });
  rootGroup.add(footingGroup);

  // 2. Floor Slabs
  const slabGroup = new THREE.Group();
  slabGroup.name = 'Category: Floors (IfcSlab)';

  for (let s = 0; s <= stories; s++) {
    const slabGeo = new THREE.BoxGeometry(length + 1.2, 0.25, width + 1.2);
    const slabMesh = new THREE.Mesh(slabGeo, s === 0 ? woodDeckMat : concreteMat);
    slabMesh.position.set(0, s * storyHeight, 0);
    slabMesh.castShadow = true;
    slabMesh.receiveShadow = true;
    slabMesh.userData = {
      type: 'REVIT_ELEMENT',
      data: {
        category: 'IfcSlab',
        name: s === 0 ? 'Foundation Ground Slab' : `Level ${s} Concrete Floor Slab`,
        thickness: '250 mm',
        area: `${((length + 1.2) * (width + 1.2)).toFixed(1)} m²`
      }
    };
    slabGroup.add(slabMesh);
  }
  rootGroup.add(slabGroup);

  // 3. Structural Columns
  const colGroup = new THREE.Group();
  colGroup.name = 'Category: Columns (IfcColumn)';

  for (let s = 0; s < stories; s++) {
    colGridX.forEach(x => {
      colGridZ.forEach(z => {
        const colGeo = new THREE.BoxGeometry(0.4, storyHeight, 0.4);
        const colMesh = new THREE.Mesh(colGeo, columnMat);
        colMesh.position.set(x, s * storyHeight + storyHeight / 2, z);
        colMesh.castShadow = true;
        colMesh.receiveShadow = true;
        colMesh.userData = {
          type: 'REVIT_ELEMENT',
          data: {
            category: 'IfcColumn',
            name: `Rectangular Steel Column 400x400mm (L${s + 1})`,
            height: `${storyHeight} m`,
            level: `Level ${s + 1}`
          }
        };
        colGroup.add(colMesh);
      });
    });
  }
  rootGroup.add(colGroup);

  // 4. Perimeter Walls & Curtain Glazing
  const wallGroup = new THREE.Group();
  wallGroup.name = 'Category: Walls & Glazing (IfcWall)';

  for (let s = 0; s < stories; s++) {
    const yCenter = s * storyHeight + storyHeight / 2;

    const backWallGeo = new THREE.BoxGeometry(length, storyHeight - 0.25, 0.2);
    const backWall = new THREE.Mesh(backWallGeo, wallMat);
    backWall.position.set(0, yCenter, -width / 2);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    backWall.userData = {
      type: 'REVIT_ELEMENT',
      data: { category: 'IfcWallStandardCase', name: `Exterior Masonry Wall 200mm (Level ${s + 1})` }
    };
    wallGroup.add(backWall);

    const glassGeo = new THREE.BoxGeometry(length - 4, storyHeight - 0.25, 0.05);
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.set(0, yCenter, width / 2);
    glassMesh.userData = {
      type: 'REVIT_ELEMENT',
      data: { category: 'IfcCurtainWall', name: `Double Glazed Curtain Wall System (Level ${s + 1})` }
    };
    wallGroup.add(glassMesh);

    for (let mx = -5; mx <= 5; mx += 2.5) {
      const mullionGeo = new THREE.BoxGeometry(0.08, storyHeight - 0.25, 0.1);
      const mullionMesh = new THREE.Mesh(mullionGeo, mullionMat);
      mullionMesh.position.set(mx, yCenter, width / 2);
      wallGroup.add(mullionMesh);
    }

    const sideWallGeo = new THREE.BoxGeometry(0.2, storyHeight - 0.25, width);
    const sideWall = new THREE.Mesh(sideWallGeo, s % 2 === 0 ? accentWallMat : wallMat);
    sideWall.position.set(-length / 2, yCenter, 0);
    sideWall.castShadow = true;
    sideWall.receiveShadow = true;
    sideWall.userData = {
      type: 'REVIT_ELEMENT',
      data: { category: 'IfcWall', name: `Insulated Facade Wall (Level ${s + 1})` }
    };
    wallGroup.add(sideWall);
  }
  rootGroup.add(wallGroup);

  // 5. Roof Structure
  const roofGroup = new THREE.Group();
  roofGroup.name = 'Category: Roof (IfcRoof)';

  const roofGeo = new THREE.BoxGeometry(length + 2, 0.4, width + 2);
  const roofMesh = new THREE.Mesh(roofGeo, concreteMat);
  roofMesh.position.set(0, stories * storyHeight + 0.2, 0);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  roofMesh.userData = {
    type: 'REVIT_ELEMENT',
    data: { category: 'IfcRoof', name: 'Insulated Flat Roof System with Drainage', slope: '0°' }
  };
  roofGroup.add(roofMesh);

  rootGroup.add(roofGroup);

  return rootGroup;
}
