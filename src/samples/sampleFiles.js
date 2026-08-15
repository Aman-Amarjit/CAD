/**
 * Authentic Engineering CAD & Structural Sample Models
 */

export const SAMPLE_STAAD_BUILDING = `STAAD SPACE
TITLE 6-STORY COMMERCIAL STEEL FRAME BUILDING
UNIT METER KN
JOINT COORDINATES
1 0.0 0.0 0.0; 2 6.0 0.0 0.0; 3 12.0 0.0 0.0;
4 0.0 3.5 0.0; 5 6.0 3.5 0.0; 6 12.0 3.5 0.0;
7 0.0 7.0 0.0; 8 6.0 7.0 0.0; 9 12.0 7.0 0.0;
10 0.0 10.5 0.0; 11 6.0 10.5 0.0; 12 12.0 10.5 0.0;
13 0.0 0.0 6.0; 14 6.0 0.0 6.0; 15 12.0 0.0 6.0;
16 0.0 3.5 6.0; 17 6.0 3.5 6.0; 18 12.0 3.5 6.0;
19 0.0 7.0 6.0; 20 6.0 7.0 6.0; 21 12.0 7.0 6.0;
22 0.0 10.5 6.0; 23 6.0 10.5 6.0; 24 12.0 10.5 6.0;
MEMBER INCIDENCES
1 1 4; 2 2 5; 3 3 6;
4 4 7; 5 5 8; 6 6 9;
7 7 10; 8 8 11; 9 9 12;
10 13 16; 11 14 17; 12 15 18;
13 16 19; 14 17 20; 15 18 21;
16 19 22; 17 20 23; 18 21 24;
19 4 5; 20 5 6; 21 7 8; 22 8 9; 23 10 11; 24 11 12;
25 16 17; 26 17 18; 27 19 20; 28 20 21; 29 22 23; 30 23 24;
31 4 16; 32 5 17; 33 6 18; 34 7 19; 35 8 20; 36 9 21; 37 10 22; 38 11 23; 39 12 24;
40 4 8; 41 5 7; 42 7 11; 43 8 10; 44 16 20; 45 17 19; 46 19 23; 47 20 22;
MEMBER PROPERTY INDIAN
1 TO 18 PRISMATIC YD 0.5 ZD 0.5
19 TO 39 TABLE ST ISMB400
40 TO 47 TABLE ST ISMC250
SUPPORTS
1 2 3 13 14 15 FIXED
CONSTANTS
E STEEL ALL
POISSON STEEL ALL
DENSITY STEEL ALL
LOAD 1 LOADTYPE Dead TITLE Dead Load - Self Weight & Floor Slab
SELFWEIGHT Y -1.0
MEMBER LOAD
19 TO 30 UNI Y -15.0
JOINT LOAD
10 11 12 22 23 24 FY -40.0
LOAD 2 LOADTYPE Live TITLE Lateral Wind Load
JOINT LOAD
4 7 10 FX 25.0
PERFORM ANALYSIS
FINISH
`;

export const SAMPLE_STAAD_TRUSS = `STAAD SPACE
TITLE WARREN TRUSS STEEL HIGHWAY BRIDGE
UNIT METER KN
JOINT COORDINATES
1 0.0 0.0 0.0; 2 4.0 0.0 0.0; 3 8.0 0.0 0.0; 4 12.0 0.0 0.0; 5 16.0 0.0 0.0;
6 2.0 3.5 0.0; 7 6.0 3.5 0.0; 8 10.0 3.5 0.0; 9 14.0 3.5 0.0;
10 0.0 0.0 4.0; 11 4.0 0.0 4.0; 12 8.0 0.0 4.0; 13 12.0 0.0 4.0; 14 16.0 0.0 4.0;
15 2.0 3.5 4.0; 16 6.0 3.5 4.0; 17 10.0 3.5 4.0; 18 14.0 3.5 4.0;
MEMBER INCIDENCES
1 1 2; 2 2 3; 3 3 4; 4 4 5;
5 6 7; 6 7 8; 7 8 9;
8 1 6; 9 6 2; 10 2 7; 11 7 3; 12 3 8; 13 8 4; 14 4 9; 15 9 5;
16 10 11; 17 11 12; 18 12 13; 19 13 14;
20 15 16; 21 16 17; 22 17 18;
23 10 15; 24 15 11; 25 11 16; 26 16 12; 27 12 17; 28 17 13; 29 13 18; 30 18 14;
31 2 11; 32 3 12; 33 4 13; 34 6 15; 35 7 16; 36 8 17; 37 9 18;
MEMBER PROPERTY INDIAN
1 TO 7 16 TO 22 TABLE ST ISMB400
8 TO 15 23 TO 30 TABLE ST ISMB300
31 TO 37 PRISMATIC YD 0.25 ZD 0.25
SUPPORTS
1 10 FIXED
5 14 PINNED
LOAD 1 LOADTYPE Live TITLE Vehicle Wheel Load Case 1
JOINT LOAD
2 3 4 11 12 13 FY -60.0
PERFORM ANALYSIS
FINISH
`;

export const SAMPLE_AUTOCAD_DXF = `0
SECTION
2
HEADER
9
$ACADVER
1
AC1015
0
ENDSEC
0
SECTION
2
TABLES
0
TABLE
2
LAYER
70
4
0
LAYER
2
0
70
0
62
7
6
CONTINUOUS
0
LAYER
2
OUTLINE
70
0
62
3
6
CONTINUOUS
0
LAYER
2
CENTERLINE
70
0
62
1
6
CENTER
0
LAYER
2
DIMENSIONS
70
0
62
5
6
CONTINUOUS
0
ENDTAB
0
ENDSEC
0
SECTION
2
ENTITIES
0
LINE
8
OUTLINE
10
-5.0
20
-5.0
30
0.0
11
5.0
20
-5.0
30
0.0
0
LINE
8
OUTLINE
10
5.0
20
-5.0
30
0.0
11
5.0
20
5.0
30
0.0
0
LINE
8
OUTLINE
10
5.0
20
5.0
30
0.0
11
-5.0
20
5.0
30
0.0
0
LINE
8
OUTLINE
10
-5.0
20
5.0
30
0.0
11
-5.0
20
-5.0
30
0.0
0
CIRCLE
8
OUTLINE
10
0.0
20
0.0
30
0.0
40
3.5
0
CIRCLE
8
OUTLINE
10
0.0
20
0.0
30
0.0
40
1.8
0
CIRCLE
8
DIMENSIONS
10
-3.0
20
-3.0
30
0.0
40
0.5
0
CIRCLE
8
DIMENSIONS
10
3.0
20
-3.0
30
0.0
40
0.5
0
CIRCLE
8
DIMENSIONS
10
3.0
20
3.0
30
0.0
40
0.5
0
CIRCLE
8
DIMENSIONS
10
-3.0
20
3.0
30
0.0
40
0.5
0
LINE
8
CENTERLINE
10
-6.5
20
0.0
30
0.0
11
6.5
20
0.0
30
0.0
0
LINE
8
CENTERLINE
10
0.0
20
-6.5
30
0.0
11
0.0
20
6.5
30
0.0
0
3DFACE
8
OUTLINE
10
-5.0
20
-5.0
30
0.0
11
5.0
20
-5.0
30
0.0
12
5.0
20
-5.0
30
2.0
13
-5.0
20
-5.0
30
2.0
0
3DFACE
8
OUTLINE
10
5.0
20
-5.0
30
0.0
11
5.0
20
5.0
30
0.0
12
5.0
20
5.0
30
2.0
13
5.0
20
-5.0
30
2.0
0
3DFACE
8
OUTLINE
10
5.0
20
5.0
30
0.0
11
-5.0
20
5.0
30
0.0
12
-5.0
20
5.0
30
2.0
13
5.0
20
5.0
30
2.0
0
3DFACE
8
OUTLINE
10
-5.0
20
5.0
30
0.0
11
-5.0
20
-5.0
30
0.0
12
-5.0
20
-5.0
30
2.0
13
-5.0
20
5.0
30
2.0
0
ENDSEC
0
EOF
`;

export const SAMPLE_MODELS_LIST = [
  {
    id: 'staad_building',
    name: 'Structure_SteelFrame_6Level.std',
    software: 'STAAD',
    extension: '.std',
    description: '6-story commercial steel building frame (Columns, ISMB400 Beams, ISMC Bracing, Fixed Supports).',
    content: SAMPLE_STAAD_BUILDING,
    type: 'STAAD'
  },
  {
    id: 'staad_truss',
    name: 'TrussBridge_Warren_16m.std',
    software: 'STAAD',
    extension: '.std',
    description: 'Warren steel truss bridge frame (Top/Bottom Chords, Web Members, Joint Nodes).',
    content: SAMPLE_STAAD_TRUSS,
    type: 'STAAD'
  },
  {
    id: 'autocad_flange',
    name: 'FlangeAssembly_3D.dxf',
    software: 'AutoCAD',
    extension: '.dxf',
    description: 'AutoCAD 2D/3D mechanical flange drawing with bolt patterns, centerlines, and 3D faces.',
    content: SAMPLE_AUTOCAD_DXF,
    type: 'DXF'
  },
  {
    id: 'parasolid_mold',
    name: 'PlasticInjectionMold_003.x_t',
    software: 'SolidWorks / NX (Parasolid)',
    extension: '.x_t',
    description: 'SolidWorks / Unigraphics NX 3D Plastic Injection Mold Assembly (A-Plate, B-Plate, Cavity Core, Side Slider, Hydraulic Cylinder).',
    type: 'PARASOLID'
  },
  {
    id: 'revit_villa',
    name: 'ArchitecturalVilla_BIM.glb',
    software: 'Revit',
    extension: '.glb',
    description: 'Revit 3D architectural BIM model (Floor Slabs, Columns, Walls, Glazing, Roof).',
    type: 'PROCEDURAL_BIM'
  }
];
