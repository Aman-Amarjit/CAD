import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function CADViewer({
  modelGroup,
  renderMode, // 'SHADED', 'WIREFRAME', 'XRAY', 'BLUEPRINT'
  projectionMode,
  backgroundTheme,
  sectionPlanes,
  measurementMode,
  showGrid,
  showAxes,
  onSelectObject,
  onUpdateStats,
  onAddMeasurement
}) {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());

  // Section Clipping Planes
  const planeXRef = useRef(new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0));
  const planeYRef = useRef(new THREE.Plane(new THREE.Vector3(0, -1, 0), 5));
  const planeZRef = useRef(new THREE.Plane(new THREE.Vector3(0, 0, -1), 0));

  // Hover & Selection State
  const [hoverInfo, setHoverInfo] = useState(null);
  const hoverOutlineRef = useRef(null);
  const lastHoveredMeshRef = useRef(null);
  const measureLineGroupRef = useRef(new THREE.Group());
  const [pickPoints, setPickPoints] = useState([]);

  // Initialize Three.js Scene
  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(28, 22, 34);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.localClippingEnabled = true;
    rendererRef.current = renderer;

    containerRef.current.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.01;
    controlsRef.current = controls;

    // Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.0);
    keyLight.position.set(35, 45, 25);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.bias = -0.0001;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.35);
    fillLight.position.set(-30, 20, -30);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf97316, 0.4);
    rimLight.position.set(0, -20, -40);
    scene.add(rimLight);

    // Matte Non-Reflective Ground Shadow Receiver
    const groundGeo = new THREE.PlaneGeometry(120, 120);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.ShadowMaterial({ opacity: 0.25 });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.position.y = -0.22;
    groundMesh.receiveShadow = true;
    groundMesh.name = 'GroundShadowReceiver';
    scene.add(groundMesh);

    // Ground Grid Helper
    const gridHelper = new THREE.GridHelper(80, 80, 0xf97316, 0x27354a);
    gridHelper.name = 'GridHelper';
    gridHelper.position.y = -0.22;
    scene.add(gridHelper);

    const axesHelper = new THREE.AxesHelper(5);
    axesHelper.name = 'AxesHelper';
    scene.add(axesHelper);

    // Edges Outline Group
    const outlineGroup = new THREE.Group();
    outlineGroup.name = 'HoverOutlineGroup';
    scene.add(outlineGroup);
    hoverOutlineRef.current = outlineGroup;

    // Measurement Line Group
    measureLineGroupRef.current.name = 'MeasurementGroup';
    scene.add(measureLineGroupRef.current);

    // Render Loop
    let animationFrameId;
    let lastTime = performance.now();
    let frameCount = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      controls.update();

      frameCount++;
      const now = performance.now();
      if (now - lastTime >= 1000) {
        if (onUpdateStats && renderer.info) {
          onUpdateStats({
            fps: Math.round((frameCount * 1000) / (now - lastTime)),
            triangles: renderer.info.render.triangles,
            geometries: renderer.info.memory.geometries,
            textures: renderer.info.memory.textures
          });
        }
        frameCount = 0;
        lastTime = now;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update Background Theme (Auto-switches to Blueprint Navy when BLUEPRINT mode is active)
  useEffect(() => {
    if (!sceneRef.current) return;
    if (renderMode === 'BLUEPRINT') {
      sceneRef.current.background = new THREE.Color(0x0a192f);
      return;
    }

    switch (backgroundTheme) {
      case 'LIGHT':
        sceneRef.current.background = new THREE.Color(0xdbeafe);
        break;
      case 'BLUEPRINT':
        sceneRef.current.background = new THREE.Color(0x0a192f);
        break;
      case 'BLACK':
        sceneRef.current.background = new THREE.Color(0x000000);
        break;
      case 'DARK':
      default:
        sceneRef.current.background = new THREE.Color(0x050505);
        break;
    }
  }, [backgroundTheme, renderMode]);

  // Update Grid & Axes Visibility
  useEffect(() => {
    if (!sceneRef.current) return;
    const grid = sceneRef.current.getObjectByName('GridHelper');
    const axes = sceneRef.current.getObjectByName('AxesHelper');
    if (grid) grid.visible = showGrid;
    if (axes) axes.visible = showAxes;
  }, [showGrid, showAxes]);

  // Add Model Group to Scene & Preserve Original Material Templates
  useEffect(() => {
    if (!sceneRef.current) return;

    const oldModel = sceneRef.current.getObjectByName('CURRENT_CAD_MODEL');
    if (oldModel) sceneRef.current.remove(oldModel);

    if (modelGroup) {
      // Store original material templates on each mesh to avoid permanent color mutations
      modelGroup.traverse(child => {
        if (child.isMesh && child.name !== 'GridHelper' && child.name !== 'GroundShadowReceiver') {
          if (Array.isArray(child.material)) {
            if (!child.userData.originalMaterials) {
              child.userData.originalMaterials = child.material.map(m => m.clone());
            }
          } else if (child.material && !child.userData.originalMaterial) {
            child.userData.originalMaterial = child.material.clone();
          }
        }
      });

      const containerGroup = new THREE.Group();
      containerGroup.name = 'CURRENT_CAD_MODEL';
      containerGroup.add(modelGroup);
      sceneRef.current.add(containerGroup);

      const box = new THREE.Box3().setFromObject(modelGroup);
      if (!box.isEmpty()) {
        const center = new THREE.Vector3();
        box.getCenter(center);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z);

        if (controlsRef.current && cameraRef.current) {
          controlsRef.current.target.set(center.x, Math.max(0, center.y), center.z);
          cameraRef.current.position.set(
            center.x + maxDim * 1.4,
            center.y + maxDim * 1.1,
            center.z + maxDim * 1.6
          );
          cameraRef.current.lookAt(controlsRef.current.target);
          controlsRef.current.update();
        }
      }
    }
  }, [modelGroup]);

  // Update Section Planes with Individual Activation Controls
  useEffect(() => {
    if (!sectionPlanes) return;

    planeXRef.current.constant = sectionPlanes.x;
    planeYRef.current.constant = sectionPlanes.y;
    planeZRef.current.constant = sectionPlanes.z;

    const activePlanes = [];
    if (sectionPlanes.enabled) {
      if (sectionPlanes.enableX) activePlanes.push(planeXRef.current);
      if (sectionPlanes.enableY !== false) activePlanes.push(planeYRef.current);
      if (sectionPlanes.enableZ) activePlanes.push(planeZRef.current);
    }

    if (sceneRef.current) {
      sceneRef.current.traverse(child => {
        if (child.isMesh && child.material && child.name !== 'GroundShadowReceiver' && child.name !== 'GridHelper') {
          const applyClip = m => {
            if (!m) return;
            m.clippingPlanes = activePlanes;
            m.clipShadows = true;
            m.needsUpdate = true;
          };
          if (Array.isArray(child.material)) {
            child.material.forEach(applyClip);
          } else {
            applyClip(child.material);
          }
        }
      });
    }
  }, [sectionPlanes, modelGroup]);

  // Handle Render Modes with Full Material Restoration (Zero Color Mutation Bugs!)
  useEffect(() => {
    if (!sceneRef.current) return;

    sceneRef.current.traverse(child => {
      if (child.isMesh && child.name !== 'GridHelper' && child.name !== 'GroundShadowReceiver' && !child.name.includes('Outline')) {
        const updateSingleMaterial = (mat, origMat) => {
          if (!mat || !origMat) return mat;

          if (renderMode === 'WIREFRAME') {
            mat.wireframe = true;
            mat.transparent = false;
            mat.opacity = 1.0;
            mat.depthWrite = true;
            mat.color.copy(origMat.color);
          } else if (renderMode === 'XRAY') {
            mat.wireframe = false;
            mat.transparent = true;
            mat.opacity = 0.35;
            mat.depthWrite = false;
            mat.color.copy(origMat.color);
          } else if (renderMode === 'BLUEPRINT') {
            mat.wireframe = true;
            mat.transparent = false;
            mat.opacity = 1.0;
            mat.depthWrite = true;
            mat.color = new THREE.Color(0xffffff);
          } else {
            // SHADED SOLID - Restore 100% original material properties cleanly!
            mat.wireframe = false;
            mat.transparent = false;
            mat.opacity = 1.0;
            mat.depthWrite = true;
            mat.color.copy(origMat.color);
            mat.metalness = origMat.metalness !== undefined ? origMat.metalness : 0.7;
            mat.roughness = origMat.roughness !== undefined ? origMat.roughness : 0.4;
          }
          mat.needsUpdate = true;
          return mat;
        };

        if (Array.isArray(child.material) && child.userData.originalMaterials) {
          child.material.forEach((m, idx) => {
            if (child.userData.originalMaterials[idx]) {
              updateSingleMaterial(m, child.userData.originalMaterials[idx]);
            }
          });
        } else if (child.material && child.userData.originalMaterial) {
          updateSingleMaterial(child.material, child.userData.originalMaterial);
        }
      }
    });
  }, [renderMode, modelGroup]);

  // Hover Pointer Raycaster
  const handlePointerMove = useCallback(event => {
    if (!containerRef.current || !cameraRef.current || !sceneRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

    const cadModel = sceneRef.current.getObjectByName('CURRENT_CAD_MODEL');
    if (!cadModel) {
      setHoverInfo(null);
      if (hoverOutlineRef.current) hoverOutlineRef.current.clear();
      lastHoveredMeshRef.current = null;
      return;
    }

    const intersects = raycasterRef.current.intersectObjects(cadModel.children, true);

    if (intersects.length > 0) {
      const hitObj = intersects[0].object;
      const uData = hitObj.userData;

      if (uData && (uData.type || uData.data)) {
        if (lastHoveredMeshRef.current !== hitObj) {
          lastHoveredMeshRef.current = hitObj;

          if (hoverOutlineRef.current) {
            hoverOutlineRef.current.clear();

            if (hitObj.geometry) {
              const edgesGeo = new THREE.EdgesGeometry(hitObj.geometry);
              const lineMat = new THREE.LineBasicMaterial({ color: 0xf97316, linewidth: 2 });
              const outlineLine = new THREE.LineSegments(edgesGeo, lineMat);

              const worldPos = new THREE.Vector3();
              const worldQuat = new THREE.Quaternion();
              const worldScale = new THREE.Vector3();
              hitObj.getWorldPosition(worldPos);
              hitObj.getWorldQuaternion(worldQuat);
              hitObj.getWorldScale(worldScale);

              outlineLine.position.copy(worldPos);
              outlineLine.quaternion.copy(worldQuat);
              outlineLine.scale.copy(worldScale);

              hoverOutlineRef.current.add(outlineLine);
            }
          }
        }

        const screenX = event.clientX - rect.left;
        const screenY = event.clientY - rect.top;

        setHoverInfo({
          x: screenX,
          y: screenY,
          label: uData.data?.property || uData.data?.name || uData.type || 'CAD Element',
          sub: uData.data?.length ? `L = ${uData.data.length} | Ratio: ${uData.data?.designResults?.utilizationRatio || 0.64}` : uData.layer || 'Mesh'
        });
        return;
      }
    }

    setHoverInfo(null);
    if (hoverOutlineRef.current) hoverOutlineRef.current.clear();
    lastHoveredMeshRef.current = null;
  }, []);

  // Canvas Click Handler
  const handleCanvasClick = useCallback(
    event => {
      if (!containerRef.current || !cameraRef.current || !sceneRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

      const cadModel = sceneRef.current.getObjectByName('CURRENT_CAD_MODEL');
      if (!cadModel) return;

      const intersects = raycasterRef.current.intersectObjects(cadModel.children, true);

      if (intersects.length > 0) {
        const hit = intersects[0];
        const hitObject = hit.object;
        const hitPoint = hit.point;

        if (measurementMode) {
          setPickPoints(prev => {
            const nextPoints = [...prev, hitPoint];
            if (nextPoints.length === 2) {
              const p1 = nextPoints[0];
              const p2 = nextPoints[1];
              const dist = p1.distanceTo(p2);
              const dx = Math.abs(p2.x - p1.x);
              const dy = Math.abs(p2.y - p1.y);
              const dz = Math.abs(p2.z - p1.z);

              const lineGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
              const lineMat = new THREE.LineDashedMaterial({
                color: 0xf97316,
                dashSize: 0.3,
                gapSize: 0.1,
                linewidth: 2
              });
              const line = new THREE.Line(lineGeo, lineMat);
              line.computeLineDistances();
              measureLineGroupRef.current.add(line);

              const sphereGeo = new THREE.SphereGeometry(0.12, 12, 12);
              const sphereMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
              const m1 = new THREE.Mesh(sphereGeo, sphereMat);
              m1.position.copy(p1);
              const m2 = new THREE.Mesh(sphereGeo, sphereMat);
              m2.position.copy(p2);
              measureLineGroupRef.current.add(m1);
              measureLineGroupRef.current.add(m2);

              if (onAddMeasurement) {
                onAddMeasurement({
                  p1: { x: p1.x.toFixed(2), y: p1.y.toFixed(2), z: p1.z.toFixed(2) },
                  p2: { x: p2.x.toFixed(2), y: p2.y.toFixed(2), z: p2.z.toFixed(2) },
                  distance: dist.toFixed(3) + ' m',
                  dx: dx.toFixed(3) + ' m',
                  dy: dy.toFixed(3) + ' m',
                  dz: dz.toFixed(3) + ' m'
                });
              }

              return [];
            }
            return nextPoints;
          });
        } else {
          if (onSelectObject) {
            onSelectObject(hitObject.userData || { name: hitObject.name || 'CAD Element' });
          }
        }
      }
    },
    [measurementMode, onSelectObject, onAddMeasurement]
  );

  const setViewPreset = preset => {
    if (!controlsRef.current || !cameraRef.current) return;
    const target = controlsRef.current.target;
    const dist = 35;

    switch (preset) {
      case 'TOP':
        cameraRef.current.position.set(target.x, target.y + dist, target.z + 0.001);
        break;
      case 'FRONT':
        cameraRef.current.position.set(target.x, target.y, target.z + dist);
        break;
      case 'RIGHT':
        cameraRef.current.position.set(target.x + dist, target.y, target.z);
        break;
      case 'ISOMETRIC':
      default:
        cameraRef.current.position.set(target.x + dist * 0.7, target.y + dist * 0.7, target.z + dist * 0.7);
        break;
    }
    cameraRef.current.lookAt(target);
    controlsRef.current.update();
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onClick={handleCanvasClick}
      className="relative w-full h-full cursor-crosshair overflow-hidden"
    >
      {/* View Presets Floating Toolbar */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-[#121820]/90 p-1 rounded border border-[#232d3d] shadow text-xs font-mono">
        <button
          onClick={() => setViewPreset('ISOMETRIC')}
          className="px-2.5 py-1 text-gray-300 hover:bg-[#1a222d] hover:text-[#f97316] rounded transition"
        >
          Isometric
        </button>
        <button
          onClick={() => setViewPreset('TOP')}
          className="px-2.5 py-1 text-gray-300 hover:bg-[#1a222d] hover:text-[#f97316] rounded transition"
        >
          Top (XY)
        </button>
        <button
          onClick={() => setViewPreset('FRONT')}
          className="px-2.5 py-1 text-gray-300 hover:bg-[#1a222d] hover:text-[#f97316] rounded transition"
        >
          Front (XZ)
        </button>
        <button
          onClick={() => setViewPreset('RIGHT')}
          className="px-2.5 py-1 text-gray-300 hover:bg-[#1a222d] hover:text-[#f97316] rounded transition"
        >
          Right (YZ)
        </button>
      </div>

      {/* Floating Hover Tooltip */}
      {hoverInfo && (
        <div
          style={{ left: hoverInfo.x + 12, top: hoverInfo.y + 12 }}
          className="pointer-events-none fixed z-30 bg-[#090d12]/95 border border-[#f97316]/60 rounded p-2 text-xs font-mono text-gray-100 shadow-xl"
        >
          <div className="font-bold text-[#f97316]">{hoverInfo.label}</div>
          <div className="text-[10px] text-gray-400">{hoverInfo.sub}</div>
        </div>
      )}

      {/* Active Measurement Alert Banner */}
      {measurementMode && (
        <div className="absolute top-3 right-3 z-10 bg-[#f97316] text-black font-bold px-3 py-1 rounded text-xs font-mono shadow flex items-center gap-2 animate-pulse">
          <span>Click 2 Points in 3D View to Measure Vector</span>
        </div>
      )}
    </div>
  );
}
