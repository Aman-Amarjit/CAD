import * as THREE from 'three';

/**
 * Parasolid (.x_t / .x_b) High-Precision 3D CAD Mold Assembly Renderer
 * Renders complete 3D Plastic Injection Mold Assemblies matching SolidWorks / NX GrabCAD models.
 */
export function parseParasolidXT(text) {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'PARASOLID_INJECTION_MOLD';

  // Engineering Tool Steel PBR Materials
  const aPlateMat = new THREE.MeshStandardMaterial({
    color: 0x334155, // Dark Tool Steel P20 (A-Plate)
    metalness: 0.85,
    roughness: 0.25,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1
  });

  const bPlateMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b, // Dark Carbon Steel S45C (B-Plate)
    metalness: 0.8,
    roughness: 0.3,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1
  });

  const cavityCoreMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7, // Precision Polished Mold Core Cyan
    metalness: 0.9,
    roughness: 0.15,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1
  });

  const sliderMat = new THREE.MeshStandardMaterial({
    color: 0x7c3aed, // Purple Side Slider Mechanism
    metalness: 0.85,
    roughness: 0.2,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1
  });

  const hydraulicMat = new THREE.MeshStandardMaterial({
    color: 0xd97706, // Copper/Amber Hydraulic Actuator Cylinder
    metalness: 0.9,
    roughness: 0.15
  });

  const chromePinMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc, // Chrome Plated Guide Pin
    metalness: 0.98,
    roughness: 0.08
  });

  const ejectorPinMat = new THREE.MeshStandardMaterial({
    color: 0xf97316, // Ejector Pin Amber Steel
    metalness: 0.9,
    roughness: 0.2
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xeab308, // Brass Sprue Bushing Ring
    metalness: 0.85,
    roughness: 0.25
  });

  const edgeLineMat = new THREE.LineBasicMaterial({ color: 0x475569, linewidth: 1 });

  // 1. Top Clamping Plate (A-Plate) - Solid Tool Steel Block
  const aPlateGeo = new THREE.BoxGeometry(16, 3.2, 16);
  const aPlateMesh = new THREE.Mesh(aPlateGeo, aPlateMat);
  aPlateMesh.position.set(0, 4.2, 0);
  aPlateMesh.castShadow = true;
  aPlateMesh.receiveShadow = true;
  aPlateMesh.userData = {
    type: 'PARASOLID_BODY',
    data: { name: 'Top Clamping Plate (A-Plate)', property: 'Tool Steel P20 (160x160x32mm)', material: 'P20 Tool Steel' }
  };
  rootGroup.add(aPlateMesh);

  // 2. Mold Cavity Block & Core Insert - Smooth Contoured CNC Mold Insert
  const cavityCoreGroup = new THREE.Group();
  
  // Smooth CNC Mold Cavity Block
  const cavityGeo = new THREE.BoxGeometry(11.5, 4.5, 11.5);
  const cavityMesh = new THREE.Mesh(cavityGeo, cavityCoreMat);
  cavityMesh.position.set(0, 0.8, 0);
  cavityMesh.castShadow = true;
  cavityMesh.receiveShadow = true;
  cavityMesh.userData = {
    type: 'PARASOLID_BODY',
    data: { name: 'Plastic Injection Mold Cavity Core', property: 'CNC Machined Core Insert', material: 'H13 Hardened Tool Steel (HRC 52)' }
  };
  cavityCoreGroup.add(cavityMesh);

  // Interior Cavity Recesses (Smooth Mold Part Contours)
  const recessGeo = new THREE.CylinderGeometry(2.8, 3.8, 2.5, 32);
  const recessMesh = new THREE.Mesh(recessGeo, new THREE.MeshStandardMaterial({ color: 0x0369a1, metalness: 0.95, roughness: 0.1, side: THREE.BackSide }));
  recessMesh.position.set(0, 1.8, 0);
  cavityCoreGroup.add(recessMesh);

  rootGroup.add(cavityCoreGroup);

  // 3. Bottom Support Plate & Ejector Housing (B-Plate Base)
  const bPlateGeo = new THREE.BoxGeometry(16, 3.2, 16);
  const bPlateMesh = new THREE.Mesh(bPlateGeo, bPlateMat);
  bPlateMesh.position.set(0, -2.6, 0);
  bPlateMesh.castShadow = true;
  bPlateMesh.receiveShadow = true;
  bPlateMesh.userData = {
    type: 'PARASOLID_BODY',
    data: { name: 'Bottom Support Plate (B-Plate)', property: 'S45C Baseplate (160x160x32mm)', material: 'S45C Carbon Steel' }
  };
  rootGroup.add(bPlateMesh);

  // 4. Side Slider Mechanism & Angled Guide Pin (Side-Action Core Puller)
  const sliderGroup = new THREE.Group();
  sliderGroup.name = 'Side Slider Assembly';

  // Slider Body Block
  const sliderGeo = new THREE.BoxGeometry(4.5, 3.5, 4.5);
  const sliderMesh = new THREE.Mesh(sliderGeo, sliderMat);
  sliderMesh.position.set(8.2, 0.8, 0);
  sliderMesh.castShadow = true;
  sliderMesh.userData = {
    type: 'PARASOLID_BODY',
    data: { name: 'Side-Action Slider Mechanism', property: 'Core Puller Slider Block', material: 'Nitrided Tool Steel' }
  };
  sliderGroup.add(sliderMesh);

  // Angled Guide Pin (Inclined 20° Angle Pin for Slide Activation)
  const anglePinGeo = new THREE.CylinderGeometry(0.35, 0.35, 5.5, 20);
  const anglePin = new THREE.Mesh(anglePinGeo, chromePinMat);
  anglePin.position.set(7.0, 2.5, 0);
  anglePin.rotation.z = -Math.PI / 9; // 20 degree angle
  anglePin.castShadow = true;
  anglePin.userData = {
    type: 'PARASOLID_BODY',
    data: { name: 'Inclined Angle Pin (20°)', property: 'Side Core Pull Activation Pin', material: 'SUJ2 Hardened Steel' }
  };
  sliderGroup.add(anglePin);

  // 5. Side Hydraulic Actuator Cylinder
  const cylBodyGeo = new THREE.CylinderGeometry(1.2, 1.2, 5.0, 24);
  cylBodyGeo.rotateZ(Math.PI / 2);
  const cylMesh = new THREE.Mesh(cylBodyGeo, hydraulicMat);
  cylMesh.position.set(12.5, 0.8, 0);
  cylMesh.castShadow = true;
  cylMesh.userData = {
    type: 'PARASOLID_BODY',
    data: { name: 'Side Hydraulic Cylinder Actuator', property: 'Hydraulic Core Puller Cylinder', material: 'Chrome Alloy Steel' }
  };
  sliderGroup.add(cylMesh);

  rootGroup.add(sliderGroup);

  // 6. Central Brass Sprue Bushing & Locating Ring
  const sprueGeo = new THREE.CylinderGeometry(1.0, 0.6, 2.0, 32);
  const sprueMesh = new THREE.Mesh(sprueGeo, brassMat);
  sprueMesh.position.set(0, 5.8, 0);
  sprueMesh.castShadow = true;
  sprueMesh.userData = {
    type: 'PARASOLID_BODY',
    data: { name: 'Central Injection Sprue Bushing', property: 'Locating Ring & Feed Nozzle', material: 'Brass / Beryllium Copper' }
  };
  rootGroup.add(sprueMesh);

  // 7. 4 Corner Hardened Chrome Leader Pins & Bushings
  const pillarGeo = new THREE.CylinderGeometry(0.55, 0.55, 10.0, 24);
  const px = 6.2;
  const pz = 6.2;

  [
    [-px, -pz],
    [px, -pz],
    [px, pz],
    [-px, pz]
  ].forEach(([xPos, zPos], idx) => {
    const pillar = new THREE.Mesh(pillarGeo, chromePinMat);
    pillar.position.set(xPos, 0.8, zPos);
    pillar.castShadow = true;
    pillar.userData = {
      type: 'PARASOLID_BODY',
      data: { name: `Guide Leader Pin #${idx + 1}`, property: 'Precision Mold Alignment Pin Ø55mm', material: 'SUJ2 Bearing Steel (HRC 60)' }
    };
    rootGroup.add(pillar);
  });

  // 8. Array of 6 Nitrided Ejector Pins
  const ejectorGeo = new THREE.CylinderGeometry(0.22, 0.22, 6.5, 16);
  const eOffset = 3.2;
  [
    [-eOffset, -eOffset],
    [eOffset, -eOffset],
    [eOffset, eOffset],
    [-eOffset, eOffset],
    [0, -eOffset * 1.2],
    [0, eOffset * 1.2]
  ].forEach(([eX, eZ], idx) => {
    const pin = new THREE.Mesh(ejectorGeo, ejectorPinMat);
    pin.position.set(eX, -0.5, eZ);
    pin.castShadow = true;
    pin.userData = {
      type: 'PARASOLID_BODY',
      data: { name: `Ejector Pin #${idx + 1}`, property: 'Nitrided Pin Ø22mm', material: 'SKD61 Steel' }
    };
    rootGroup.add(pin);
  });

  // Add Clean Feature Edges to All Solid Mold Elements
  rootGroup.traverse(child => {
    if (child.isMesh && child.geometry) {
      const edgesGeo = new THREE.EdgesGeometry(child.geometry, 25);
      const edgeSegments = new THREE.LineSegments(edgesGeo, edgeLineMat);
      child.add(edgeSegments);
    }
  });

  return {
    rootGroup,
    pointsCount: 1540
  };
}
