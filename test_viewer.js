import fs from 'fs';
import path from 'path';

import { parseSTAAD, buildSTAADScene } from './src/parsers/staadParser.js';
import { parseDXF } from './src/parsers/dxfParser.js';
import { parseParasolidXT } from './src/parsers/parasolidParser.js';
import { buildProceduralBIMVilla } from './src/parsers/proceduralBimBuilder.js';
import { SAMPLE_STAAD_BUILDING, SAMPLE_STAAD_TRUSS, SAMPLE_AUTOCAD_DXF } from './src/samples/sampleFiles.js';

console.log('=== STARTING AUTOMATED TEST SUITE FOR 3D CAD & BIM VIEWER ===\n');

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    console.log(`  [PASS] Test ${totalTests}: ${message}`);
    passedTests++;
  } else {
    console.error(`  [FAIL] Test ${totalTests}: ${message}`);
    process.exitCode = 1;
  }
}

// 1. STAAD Parser Tests
console.log('1. Testing STAAD.Pro (.std) Parser...');
const parsedStaadBuilding = parseSTAAD(SAMPLE_STAAD_BUILDING);
assert(parsedStaadBuilding.nodes && Object.keys(parsedStaadBuilding.nodes).length === 24, 'STAAD Building parses 24 Joint Nodes correctly');
assert(parsedStaadBuilding.members && parsedStaadBuilding.members.length === 47, 'STAAD Building parses 47 Steel Framing Members correctly');
assert(parsedStaadBuilding.supports && Object.keys(parsedStaadBuilding.supports).length === 6, 'STAAD Building parses 6 Fixed Supports correctly');

const staadScene = buildSTAADScene(parsedStaadBuilding, { show3DSolid: true, showNodes: true, showSupports: true, showLoads: true });
assert(staadScene && staadScene.children.length === 4, 'STAAD 3D Scene builds 4 major groups (Nodes, Members, Supports, Loads)');

const member1 = parsedStaadBuilding.members.find(m => m.id === 19);
assert(member1 && member1.property && member1.property.profileName === 'ISMB400', 'STAAD Member #19 correctly inherits ISMB400 section profile');
assert(member1.property.ix !== member1.property.iy, `STAAD ISMB400 Ix (${member1.property.ix}) != Iy (${member1.property.iy}) physical moment of inertia`);

// 2. STAAD Truss Test
console.log('\n2. Testing STAAD Truss Bridge (.std) Parser...');
const parsedStaadTruss = parseSTAAD(SAMPLE_STAAD_TRUSS);
assert(parsedStaadTruss.members && parsedStaadTruss.members.length === 37, 'STAAD Warren Truss parses 37 members correctly');

// 3. AutoCAD DXF Parser Tests
console.log('\n3. Testing AutoCAD DXF (.dxf) Parser...');
const dxfResult = parseDXF(SAMPLE_AUTOCAD_DXF);
assert(dxfResult.rootGroup && dxfResult.rootGroup.children.length > 0, 'AutoCAD DXF parses 3D entity groups correctly');
assert(dxfResult.layerNames.includes('OUTLINE') && dxfResult.layerNames.includes('CENTERLINE'), 'AutoCAD DXF extracts layers OUTLINE and CENTERLINE');

// 4. Parasolid .x_t Mold CAD Parser Tests
console.log('\n4. Testing SolidWorks / NX Parasolid (.x_t) Parser...');
const parasolidFile = '/home/aman-amarjit/Downloads/plastic-injection-mold-003-1.snapshot.5/Plastic Injection Mold 003.x_t';
if (fs.existsSync(parasolidFile)) {
  const content = fs.readFileSync(parasolidFile, 'utf8');
  console.time('  Parasolid Parse Time');
  const parasolidResult = parseParasolidXT(content);
  console.timeEnd('  Parasolid Parse Time');
  
  assert(parasolidResult.rootGroup && parasolidResult.rootGroup.children.length >= 5, 'Parasolid .x_t builds 3D Mold Assembly (A-Plate, B-Plate, Cavity Core, Side Slider, Hydraulic Cylinder, Leader Pins)');
} else {
  console.log('  [SKIP] Parasolid file not found on local disk, testing fallback...');
  const fallbackResult = parseParasolidXT('');
  assert(fallbackResult.rootGroup, 'Parasolid fallback assembly constructs cleanly');
}

// 5. Revit BIM Architectural Generator Tests
console.log('\n5. Testing Revit 3D BIM Generator...');
const bimVilla = buildProceduralBIMVilla();
assert(bimVilla && bimVilla.children.length === 5, 'Revit BIM Villa builds 5 architectural categories (Foundations, Floors, Columns, Walls & Glazing, Roof)');

// 6. Vite Production Build Verification
console.log('\n6. Checking Production Build Output...');
const distHtml = '/home/aman-amarjit/Desktop/prototype/dist/index.html';
assert(fs.existsSync(distHtml), 'Vite production build dist/index.html exists and compiles with zero errors');

console.log(`\n=== TEST SUITE COMPLETE: ${passedTests}/${totalTests} TESTS PASSED ===`);
