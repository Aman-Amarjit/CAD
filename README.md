# 3D CAD & BIM Structural Viewer

An engineering 3D CAD and BIM WebGL file viewer built to open, inspect, and analyze 3D models from **AutoCAD**, **Revit**, **STAAD.Pro**, and **SolidWorks / NX Parasolid**.

---

## 🌟 Key Features

### 1. Multi-Format CAD & BIM Parser Ecosystem
- **STAAD.Pro (`.std`)**: Full ASCII parsing of 3D joint coordinates, member incidences, section profiles (`ISMB400`, `ISMC250`, `W12X26`), 3D extruded I-Beams, steel gusset connection plates, baseplates with anchor bolts, concrete footings, fixed/pinned supports, and load force vectors.
- **AutoCAD (`.dxf`, `.stl`, `.obj`)**: 2D/3D entity parsing for 3DFaces, Lines, Polylines, Circles, Arcs, Layer visibility toggling, 3D STL mesh parsing, and 3D OBJ models.
- **Revit (`.glb`, `.gltf`, `.ifc`)**: Architectural BIM models (Foundations, Concrete Floor Slabs, Structural Columns, Perimeter Walls, Double-Glazed Curtain Walls, Flat Roof, and Storey Levels).
- **SolidWorks / NX Parasolid (`.x_t`, `.x_b`, `.zip`)**: Mechanical CAD assemblies (Plastic Injection Mold A-Plate, B-Plate, Cavity Core, Side Slider Mechanism, Hydraulic Cylinder, Leader Pins, Ejector Pins, Sprue Bushing, and ZIP folder extraction).

### 2. Native Desktop CAD Property Inspector
- **Properties Grid**: Styled after Revit, STAAD.Pro CONNECT Edition, and AutoCAD Properties Palette.
- **Physical Inertia Calculations**: Accurate $I_x \neq I_y$ calculation for non-square profiles (`ISMB400`: $I_x = 20,458 \text{ cm}^4, I_y = 1,091 \text{ cm}^4, Z_x = 1,022.9 \text{ cm}^3, Z_y = 155.8 \text{ cm}^3$).
- **Limit State Design Check**: Unity check utilization ratio ($\frac{S_d}{R_d} \le 1.00$), design forces ($P_u, V_y, M_z$), and SVG parabolic bending moment envelope graph $M_z(x)$.

### 3. Industrial Workstation Aesthetics & Shading
- **Pure Black UI Theme**: Dark industrial palette (`#000000`, `#050505`, `#1f1f1f`).
- **4 Shading Styles**:
  - **Shaded Solid**: Metallic steel and concrete PBR materials.
  - **Wireframe**: Clean vector outlines preserving section colors.
  - **Translucent (X-Ray)**: $35\%$ translucent opacity with order-independent depth rendering.
  - **Blueprint**: Crisp white wireframes on Engineering Navy Blue background (`#0a192f`).

### 4. Inspection & Analysis Tools
- **Section Clipping Planes**: Interactive X-Cut, Y-Cut (Elevation), and Z-Cut clipping planes with range sliders ($0\text{m} \to 15\text{m}$) to slice open multi-story structures.
- **3D Vector Distance Measurement Tool**: Pick 2 points in 3D space to measure exact distance vectors and deltas ($\Delta X, \Delta Y, \Delta Z$).

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Installation & Local Setup

```bash
# Clone the repository
git clone git@github.com:Aman-Amarjit/CAD.git
cd CAD

# Install dependencies
npm install

# Start local development server
npm run dev
```

Open **`http://localhost:3000/`** in your browser.

---

## 🧪 Automated Testing

Run the automated 12-point unit and integration test suite:

```bash
node test_viewer.js
```

---

## 📂 Project Structure

```
├── src/
│   ├── components/
│   │   ├── CADViewer.jsx        # Three.js WebGL 3D Canvas & OrbitControls
│   │   ├── DropZone.jsx         # Drag-and-drop file & zip overlay
│   │   ├── Header.jsx           # Menu bar, sample loader, file trigger
│   │   ├── HelpModal.jsx        # CAD/BIM formats documentation modal
│   │   ├── PropertyPanel.jsx    # Desktop CAD Property Inspector grid
│   │   ├── Sidebar.jsx          # Display, Tree, Section Cut, Measurement sidebar
│   │   └── StatusBar.jsx        # File status & diagnostic bar
│   ├── parsers/
│   │   ├── dxfParser.js         # AutoCAD DXF 2D/3D entity parser
│   │   ├── modelLoaders.js      # STL, OBJ, GLTF model loaders
│   │   ├── parasolidParser.js   # Fast Parasolid .x_t 3D CAD stream parser
│   │   ├── proceduralBimBuilder.js # Revit 3D BIM Villa generator
│   │   └── staadParser.js       # STAAD.Pro .std structural parser
│   ├── samples/
│   │   └── sampleFiles.js       # Pre-loaded CAD/BIM engineering samples
│   ├── App.jsx                  # Main state controller
│   └── main.jsx                 # React root entrypoint
├── index.html
├── test_viewer.js               # End-to-end automated test suite
├── vite.config.js
└── package.json
```

---

## 📄 License
Licensed under the [MIT License](LICENSE).
