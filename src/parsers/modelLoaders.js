import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/**
 * Loads STL binary or ASCII CAD mesh
 */
export function loadSTL(arrayBuffer) {
  const loader = new STLLoader();
  const geometry = loader.parse(arrayBuffer);
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    color: 0x94a3b8, // Metallic slate gray
    metalness: 0.6,
    roughness: 0.3,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'CAD_STL_MESH';
  mesh.userData = {
    type: 'CAD_STL',
    vertexCount: geometry.attributes.position ? geometry.attributes.position.count : 0
  };

  const group = new THREE.Group();
  group.name = 'STL_MODEL';
  group.add(mesh);
  return group;
}

/**
 * Loads OBJ text CAD mesh
 */
export function loadOBJ(text) {
  const loader = new OBJLoader();
  const objGroup = loader.parse(text);

  const defaultMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8, // CAD Cyan Blue
    metalness: 0.5,
    roughness: 0.4,
    side: THREE.DoubleSide
  });

  objGroup.traverse(child => {
    if (child.isMesh) {
      child.material = defaultMat;
      child.geometry.computeVertexNormals();
      child.userData = { type: 'CAD_OBJ_MESH', name: child.name || 'OBJ Element' };
    }
  });

  objGroup.name = 'OBJ_MODEL';
  return objGroup;
}

/**
 * Loads GLTF/GLB 3D BIM or CAD model
 */
export function loadGLTF(arrayBufferOrUrl) {
  return new Promise((resolve, reject) => {
    const loader = new GLTFLoader();
    
    if (typeof arrayBufferOrUrl === 'string') {
      loader.load(
        arrayBufferOrUrl,
        gltf => {
          normalizeSceneMaterials(gltf.scene);
          resolve(gltf.scene);
        },
        undefined,
        err => reject(err)
      );
    } else {
      loader.parse(
        arrayBufferOrUrl,
        '',
        gltf => {
          normalizeSceneMaterials(gltf.scene);
          resolve(gltf.scene);
        },
        err => reject(err)
      );
    }
  });
}

function normalizeSceneMaterials(scene) {
  scene.traverse(child => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      if (!child.userData.type) {
        child.userData = {
          type: 'BIM_GLTF_ELEMENT',
          name: child.name || 'BIM Element'
        };
      }
    }
  });
}

/**
 * Calculates bounding box and centers any Three.js 3D Object at origin
 */
export function centerAndScaleModel(object3D) {
  const box = new THREE.Box3().setFromObject(object3D);
  const size = new THREE.Vector3();
  box.getSize(size);

  const maxDim = Math.max(size.x, size.y, size.z);
  const center = new THREE.Vector3();
  box.getCenter(center);

  // Translate to origin
  object3D.position.sub(center);

  return {
    boundingSize: size,
    maxDim,
    center
  };
}
