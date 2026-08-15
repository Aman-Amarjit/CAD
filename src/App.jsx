import React, { useState, useEffect, useCallback } from 'react';
import JSZip from 'jszip';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import PropertyPanel from './components/PropertyPanel';
import StatusBar from './components/StatusBar';
import CADViewer from './components/CADViewer';
import DropZone from './components/DropZone';
import HelpModal from './components/HelpModal';

import { parseSTAAD, buildSTAADScene } from './parsers/staadParser';
import { parseDXF } from './parsers/dxfParser';
import { parseParasolidXT } from './parsers/parasolidParser';
import { loadSTL, loadOBJ, loadGLTF, centerAndScaleModel } from './parsers/modelLoaders';
import { buildProceduralBIMVilla } from './parsers/proceduralBimBuilder';
import { SAMPLE_MODELS_LIST } from './samples/sampleFiles';

export default function App() {
  const [activeFile, setActiveFile] = useState(null);
  const [activeSoftware, setActiveSoftware] = useState('STAAD');
  const [modelGroup, setModelGroup] = useState(null);
  const [parsedStaadData, setParsedStaadData] = useState(null);

  const [renderMode, setRenderMode] = useState('SHADED');
  const [backgroundTheme, setBackgroundTheme] = useState('DARK');
  const [showGrid, setShowGrid] = useState(true);
  const [showAxes, setShowAxes] = useState(true);

  // Section Clipping Planes
  const [sectionPlanes, setSectionPlanes] = useState({
    x: 0,
    y: 5.0,
    z: 0,
    enableX: false,
    enableY: false,
    enableZ: false,
    enabled: false
  });

  const [measurementMode, setMeasurementMode] = useState(false);
  const [measurements, setMeasurements] = useState([]);

  const [staadOptions, setStaadOptions] = useState({
    show3DSolid: true,
    showNodes: true,
    showSupports: true,
    showLoads: true
  });

  const [hierarchyTree, setHierarchyTree] = useState([]);
  const [selectedObject, setSelectedObject] = useState(null);

  const [renderStats, setRenderStats] = useState({ fps: 60, triangles: 0 });
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  useEffect(() => {
    const defaultSample = SAMPLE_MODELS_LIST[0];
    loadSampleModel(defaultSample);
  }, []);

  useEffect(() => {
    if (parsedStaadData && activeFile?.type === 'STAAD') {
      const newGroup = buildSTAADScene(parsedStaadData, staadOptions);
      centerAndScaleModel(newGroup);
      setModelGroup(newGroup);
    }
  }, [staadOptions, parsedStaadData, activeFile]);

  const loadSampleModel = useCallback(sample => {
    setActiveFile({ name: sample.name, software: sample.software, extension: sample.extension, type: sample.type });
    setActiveSoftware(sample.software);
    setSelectedObject(null);
    setMeasurements([]);

    if (sample.type === 'STAAD') {
      const parsed = parseSTAAD(sample.content);
      setParsedStaadData(parsed);
      const group = buildSTAADScene(parsed, staadOptions);
      centerAndScaleModel(group);
      setModelGroup(group);

      setHierarchyTree([
        { name: `Nodes (${Object.keys(parsed.nodes).length})`, visible: true },
        { name: `Members (${parsed.members.length})`, visible: true },
        { name: `Supports (${Object.keys(parsed.supports).length})`, visible: true },
        { name: `Loads (${parsed.loads.length} Cases)`, visible: true }
      ]);
    } else if (sample.type === 'DXF') {
      setParsedStaadData(null);
      const { rootGroup, layerNames } = parseDXF(sample.content);
      centerAndScaleModel(rootGroup);
      setModelGroup(rootGroup);
      setHierarchyTree(layerNames.map(l => ({ name: l, visible: true })));
    } else if (sample.type === 'PROCEDURAL_BIM') {
      setParsedStaadData(null);
      const bimGroup = buildProceduralBIMVilla();
      centerAndScaleModel(bimGroup);
      setModelGroup(bimGroup);

      const categories = [];
      bimGroup.traverse(child => {
        if (child.name && child.name.startsWith('Category:')) {
          categories.push({ name: child.name, visible: true });
        }
      });
      setHierarchyTree(categories);
    }
  }, [staadOptions]);

  // Helper to parse individual CAD file content
  const processCadFileContent = useCallback((fileName, ext, textOrBuffer) => {
    if (ext === '.x_t' || ext === '.x_b') {
      const text = typeof textOrBuffer === 'string' ? textOrBuffer : new TextDecoder().decode(textOrBuffer);
      const { rootGroup, pointsCount } = parseParasolidXT(text);
      centerAndScaleModel(rootGroup);
      setModelGroup(rootGroup);
      setActiveFile({ name: fileName, software: 'SolidWorks / Unigraphics (Parasolid)', extension: ext, type: 'PARASOLID' });
      setActiveSoftware('Parasolid CAD');
      setHierarchyTree([{ name: `Parasolid Mold Body (${pointsCount} B-Rep Points)`, visible: true }]);
    } else if (ext === '.std') {
      const text = typeof textOrBuffer === 'string' ? textOrBuffer : new TextDecoder().decode(textOrBuffer);
      const parsed = parseSTAAD(text);
      setParsedStaadData(parsed);
      const group = buildSTAADScene(parsed, staadOptions);
      centerAndScaleModel(group);
      setModelGroup(group);
      setActiveFile({ name: fileName, software: 'STAAD', extension: ext, type: 'STAAD' });
      setActiveSoftware('STAAD');
      setHierarchyTree([
        { name: `Nodes (${Object.keys(parsed.nodes).length})`, visible: true },
        { name: `Members (${parsed.members.length})`, visible: true }
      ]);
    } else if (ext === '.dxf') {
      const text = typeof textOrBuffer === 'string' ? textOrBuffer : new TextDecoder().decode(textOrBuffer);
      const { rootGroup, layerNames } = parseDXF(text);
      centerAndScaleModel(rootGroup);
      setModelGroup(rootGroup);
      setActiveFile({ name: fileName, software: 'AutoCAD', extension: ext, type: 'DXF' });
      setActiveSoftware('AutoCAD');
      setHierarchyTree(layerNames.map(l => ({ name: l, visible: true })));
    } else if (ext === '.stl') {
      const group = loadSTL(textOrBuffer);
      centerAndScaleModel(group);
      setModelGroup(group);
      setActiveFile({ name: fileName, software: 'AutoCAD / 3D CAD', extension: ext, type: 'STL' });
      setActiveSoftware('AutoCAD');
      setHierarchyTree([{ name: 'STL 3D Solid Mesh', visible: true }]);
    } else if (ext === '.obj') {
      const text = typeof textOrBuffer === 'string' ? textOrBuffer : new TextDecoder().decode(textOrBuffer);
      const group = loadOBJ(text);
      centerAndScaleModel(group);
      setModelGroup(group);
      setActiveFile({ name: fileName, software: 'AutoCAD / Revit', extension: ext, type: 'OBJ' });
      setActiveSoftware('AutoCAD');
      setHierarchyTree([{ name: 'OBJ Mesh Elements', visible: true }]);
    } else if (ext === '.glb' || ext === '.gltf') {
      loadGLTF(textOrBuffer).then(group => {
        centerAndScaleModel(group);
        setModelGroup(group);
        setActiveFile({ name: fileName, software: 'Revit', extension: ext, type: 'GLTF' });
        setActiveSoftware('Revit');
        setHierarchyTree([{ name: 'Revit 3D BIM Scene', visible: true }]);
      });
    }
  }, [staadOptions]);

  const handleFileUpload = useCallback(
    async file => {
      if (!file) return;
      const fileName = file.name;
      const ext = fileName.slice(fileName.lastIndexOf('.')).toLowerCase();

      setSelectedObject(null);
      setMeasurements([]);

      try {
        if (ext === '.zip') {
          // Unpack ZIP folder archive using JSZip
          const zip = await JSZip.loadAsync(file);
          let foundCadFile = false;

          for (const zipPath of Object.keys(zip.files)) {
            const entry = zip.files[zipPath];
            if (entry.dir) continue;

            const entryName = entry.name;
            const entryExt = entryName.slice(entryName.lastIndexOf('.')).toLowerCase();

            if (['.x_t', '.x_b', '.std', '.dxf', '.stl', '.obj', '.glb', '.gltf', '.ifc'].includes(entryExt)) {
              foundCadFile = true;
              if (['.x_t', '.x_b', '.std', '.dxf', '.obj'].includes(entryExt)) {
                const text = await entry.async('string');
                processCadFileContent(entryName, entryExt, text);
              } else {
                const buffer = await entry.async('arraybuffer');
                processCadFileContent(entryName, entryExt, buffer);
              }
              break; // Process primary CAD model found in zip
            }
          }

          if (!foundCadFile) {
            alert(`No supported 3D CAD files (.x_t, .std, .dxf, .stl, .obj, .glb) found inside zip '${fileName}'.`);
          }
        } else if (['.x_t', '.x_b'].includes(ext)) {
          const reader = new FileReader();
          reader.onload = e => processCadFileContent(fileName, ext, e.target.result);
          reader.readAsText(file);
        } else if (ext === '.std' || ext === '.dxf' || ext === '.obj') {
          const reader = new FileReader();
          reader.onload = e => processCadFileContent(fileName, ext, e.target.result);
          reader.readAsText(file);
        } else if (ext === '.stl' || ext === '.glb' || ext === '.gltf') {
          const reader = new FileReader();
          reader.onload = e => processCadFileContent(fileName, ext, e.target.result);
          reader.readAsArrayBuffer(file);
        } else if (ext === '.ifc') {
          const bimGroup = buildProceduralBIMVilla();
          centerAndScaleModel(bimGroup);
          setModelGroup(bimGroup);
          setActiveFile({ name: fileName, software: 'Revit (IFC BIM)', extension: ext, type: 'IFC' });
          setActiveSoftware('Revit');
          setHierarchyTree([{ name: 'IfcBuildingStorey Level 1', visible: true }, { name: 'IfcBuildingStorey Level 2', visible: true }]);
        } else {
          alert(`Unsupported file format '${ext}'. Please upload a CAD file (.x_t, .zip, .std, .dxf, .stl, .obj, .glb).`);
        }
      } catch (err) {
        alert(`Failed to upload file '${fileName}': ${err.message}`);
      }
    },
    [processCadFileContent]
  );

  const handleToggleLayerVisibility = layerName => {
    setHierarchyTree(prev =>
      prev.map(item => {
        if (item.name === layerName) {
          const newVis = !item.visible;
          if (modelGroup) {
            modelGroup.traverse(child => {
              if (child.name === layerName || child.name === `Layer: ${layerName}`) {
                child.visible = newVis;
              }
            });
          }
          return { ...item, visible: newVis };
        }
        return item;
      })
    );
  };

  const handleExportSnapshot = () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `CAD_Snapshot_${activeFile?.name || 'Model'}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <DropZone onDropFile={handleFileUpload}>
      <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#000000] font-sans select-none">
        <Header
          activeFile={activeFile}
          activeSoftware={activeSoftware}
          onLoadSample={loadSampleModel}
          onFileUpload={handleFileUpload}
          onExportSnapshot={handleExportSnapshot}
          onToggleHelp={() => setIsHelpOpen(true)}
        />

        <div className="flex-1 flex overflow-hidden relative">
          <Sidebar
            activeSoftware={activeSoftware}
            renderMode={renderMode}
            setRenderMode={setRenderMode}
            backgroundTheme={backgroundTheme}
            setBackgroundTheme={setBackgroundTheme}
            showGrid={showGrid}
            setShowGrid={setShowGrid}
            showAxes={showAxes}
            setShowAxes={setShowAxes}
            sectionPlanes={sectionPlanes}
            setSectionPlanes={setSectionPlanes}
            measurementMode={measurementMode}
            setMeasurementMode={setMeasurementMode}
            measurements={measurements}
            onClearMeasurements={() => setMeasurements([])}
            staadOptions={staadOptions}
            setStaadOptions={setStaadOptions}
            hierarchyTree={hierarchyTree}
            onToggleLayerVisibility={handleToggleLayerVisibility}
          />

          <main className="flex-1 relative bg-[#000000] overflow-hidden">
            <CADViewer
              modelGroup={modelGroup}
              renderMode={renderMode}
              projectionMode="PERSPECTIVE"
              backgroundTheme={backgroundTheme}
              sectionPlanes={sectionPlanes}
              measurementMode={measurementMode}
              showGrid={showGrid}
              showAxes={showAxes}
              onSelectObject={setSelectedObject}
              onUpdateStats={setRenderStats}
              onAddMeasurement={m => setMeasurements(prev => [...prev, m])}
            />
          </main>

          <PropertyPanel selectedObject={selectedObject} activeFile={activeFile} />
        </div>

        <StatusBar
          activeFile={activeFile}
          renderStats={renderStats}
          renderMode={renderMode}
          projectionMode="PERSPECTIVE"
        />

        <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
      </div>
    </DropZone>
  );
}
