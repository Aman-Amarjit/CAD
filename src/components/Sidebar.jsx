import React, { useState } from 'react';
import {
  Layers,
  Eye,
  EyeOff,
  Sliders,
  Scissors,
  Ruler,
  Activity,
  Grid,
  Box,
  Trash2
} from 'lucide-react';

export default function Sidebar({
  activeSoftware,
  renderMode,
  setRenderMode,
  backgroundTheme,
  setBackgroundTheme,
  showGrid,
  setShowGrid,
  showAxes,
  setShowAxes,
  sectionPlanes,
  setSectionPlanes,
  measurementMode,
  setMeasurementMode,
  measurements,
  onClearMeasurements,
  staadOptions,
  setStaadOptions,
  hierarchyTree,
  onToggleLayerVisibility
}) {
  const [activeTab, setActiveTab] = useState('RENDER');

  return (
    <aside className="w-72 bg-[#000000] border-r border-[#1f1f1f] flex flex-col h-[calc(100vh-2.75rem)] z-10 text-xs font-sans select-none">
      {/* Navigation Tabs */}
      <div className="flex border-b border-[#1f1f1f] bg-[#050505]">
        <button
          onClick={() => setActiveTab('RENDER')}
          className={`flex-1 py-2 text-[11px] font-sans font-medium flex items-center justify-center gap-1 border-b-2 transition ${
            activeTab === 'RENDER'
              ? 'border-sky-500 text-sky-400 bg-[#000000]'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Display</span>
        </button>

        <button
          onClick={() => setActiveTab('HIERARCHY')}
          className={`flex-1 py-2 text-[11px] font-sans font-medium flex items-center justify-center gap-1 border-b-2 transition ${
            activeTab === 'HIERARCHY'
              ? 'border-sky-500 text-sky-400 bg-[#000000]'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Tree</span>
        </button>

        <button
          onClick={() => setActiveTab('CLIPPING')}
          className={`flex-1 py-2 text-[11px] font-sans font-medium flex items-center justify-center gap-1 border-b-2 transition ${
            activeTab === 'CLIPPING'
              ? 'border-sky-500 text-sky-400 bg-[#000000]'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          }`}
        >
          <Scissors className="w-3.5 h-3.5" />
          <span>Section</span>
        </button>

        <button
          onClick={() => setActiveTab('MEASURE')}
          className={`flex-1 py-2 text-[11px] font-sans font-medium flex items-center justify-center gap-1 border-b-2 transition ${
            activeTab === 'MEASURE'
              ? 'border-sky-500 text-sky-400 bg-[#000000]'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          }`}
        >
          <Ruler className="w-3.5 h-3.5" />
          <span>Measure</span>
        </button>

        {activeSoftware === 'STAAD' && (
          <button
            onClick={() => setActiveTab('STAAD')}
            className={`flex-1 py-2 text-[11px] font-sans font-medium flex items-center justify-center gap-1 border-b-2 transition ${
              activeTab === 'STAAD'
                ? 'border-sky-500 text-sky-400 bg-[#000000]'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>STAAD</span>
          </button>
        )}
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3.5 bg-[#000000]">
        {/* RENDER TAB */}
        {activeTab === 'RENDER' && (
          <div className="space-y-3.5">
            <div>
              <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1.5 font-semibold">
                Shading Style
              </label>
              <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                {[
                  { id: 'SHADED', label: 'Shaded Solid' },
                  { id: 'WIREFRAME', label: 'Wireframe' },
                  { id: 'XRAY', label: 'Translucent' },
                  { id: 'BLUEPRINT', label: 'Blueprint' }
                ].map(mode => (
                  <button
                    key={mode.id}
                    onClick={() => setRenderMode(mode.id)}
                    className={`py-1.5 px-2 rounded border text-left transition ${
                      renderMode === mode.id
                        ? 'bg-sky-500/15 border-sky-500 text-sky-400 font-medium'
                        : 'border-[#1f1f1f] bg-[#0a0a0a] text-gray-300 hover:border-gray-600'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] text-gray-400 uppercase tracking-wider block mb-1.5 font-semibold">
                Viewport Environment
              </label>
              <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                {[
                  { id: 'DARK', label: 'Dark Charcoal' },
                  { id: 'LIGHT', label: 'Light Blue' },
                  { id: 'BLUEPRINT', label: 'Blueprint Blue' },
                  { id: 'BLACK', label: 'Solid Black' }
                ].map(bg => (
                  <button
                    key={bg.id}
                    onClick={() => setBackgroundTheme(bg.id)}
                    className={`py-1.5 px-2 rounded border text-left transition ${
                      backgroundTheme === bg.id
                        ? 'bg-sky-500/15 border-sky-500 text-sky-400 font-medium'
                        : 'border-[#1f1f1f] bg-[#0a0a0a] text-gray-300 hover:border-gray-600'
                    }`}
                  >
                    {bg.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#1f1f1f] space-y-1.5">
              <label className="flex items-center justify-between p-2 rounded bg-[#0a0a0a] border border-[#1f1f1f] cursor-pointer hover:border-gray-600">
                <span className="flex items-center gap-2 text-gray-300">
                  <Grid className="w-3.5 h-3.5 text-sky-400" />
                  <span>Ground Grid</span>
                </span>
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={e => setShowGrid(e.target.checked)}
                  className="rounded border-[#1f1f1f] bg-[#000000] text-sky-500"
                />
              </label>

              <label className="flex items-center justify-between p-2 rounded bg-[#0a0a0a] border border-[#1f1f1f] cursor-pointer hover:border-gray-600">
                <span className="flex items-center gap-2 text-gray-300">
                  <Box className="w-3.5 h-3.5 text-sky-400" />
                  <span>Axis Indicator (XYZ)</span>
                </span>
                <input
                  type="checkbox"
                  checked={showAxes}
                  onChange={e => setShowAxes(e.target.checked)}
                  className="rounded border-[#1f1f1f] bg-[#000000] text-sky-500"
                />
              </label>
            </div>
          </div>
        )}

        {/* HIERARCHY TAB */}
        {activeTab === 'HIERARCHY' && (
          <div className="space-y-2 text-[11px]">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#1f1f1f]">
              <span className="text-gray-400 uppercase text-[10px]">Model Tree Structure</span>
              <span className="text-gray-400 font-mono text-[10px]">{hierarchyTree?.length || 0} Layers</span>
            </div>

            <div className="space-y-1 max-h-[380px] overflow-y-auto">
              {hierarchyTree && hierarchyTree.length > 0 ? (
                hierarchyTree.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 rounded bg-[#0a0a0a] border border-[#1f1f1f] hover:border-gray-600 transition"
                  >
                    <span className="truncate max-w-[170px] text-gray-200">{item.name}</span>
                    <button
                      onClick={() => onToggleLayerVisibility && onToggleLayerVisibility(item.name)}
                      className="text-gray-400 hover:text-sky-400"
                    >
                      {item.visible !== false ? <Eye className="w-3.5 h-3.5 text-[#f97316]" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-center py-6 text-gray-500">No layers detected</p>
              )}
            </div>
          </div>
        )}

        {/* CLIPPING TAB */}
        {activeTab === 'CLIPPING' && (
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#1f1f1f]">
              <span className="text-gray-400 uppercase text-[10px] font-bold">Section Planes</span>
              <label className="flex items-center gap-1.5 cursor-pointer text-[11px]">
                <input
                  type="checkbox"
                  checked={sectionPlanes.enabled}
                  onChange={e => setSectionPlanes(prev => ({ ...prev, enabled: e.target.checked }))}
                  className="rounded border-[#1f1f1f] bg-[#000000] text-sky-500"
                />
                <span className={sectionPlanes.enabled ? 'text-sky-400 font-bold' : 'text-gray-400'}>
                  {sectionPlanes.enabled ? 'Enabled' : 'Off'}
                </span>
              </label>
            </div>

            {/* X-Cut Controls */}
            <div className="space-y-1.5 p-2.5 rounded bg-[#0a0a0a] border border-[#1f1f1f]">
              <div className="flex items-center justify-between text-[11px]">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sectionPlanes.enableX}
                    disabled={!sectionPlanes.enabled}
                    onChange={e => setSectionPlanes(prev => ({ ...prev, enableX: e.target.checked }))}
                    className="rounded border-[#1f1f1f] bg-[#000000] text-red-500"
                  />
                  <span className="text-red-400 font-medium">X-Plane Cut</span>
                </label>
                <span className="text-gray-400 font-mono">{sectionPlanes.x.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min="-20"
                max="20"
                step="0.5"
                value={sectionPlanes.x}
                disabled={!sectionPlanes.enabled || !sectionPlanes.enableX}
                onChange={e => setSectionPlanes(prev => ({ ...prev, x: parseFloat(e.target.value) }))}
                className="w-full accent-red-400 cursor-pointer disabled:opacity-30"
              />
            </div>

            {/* Y-Cut (Elevation) Controls */}
            <div className="space-y-1.5 p-2.5 rounded bg-[#0a0a0a] border border-[#1f1f1f]">
              <div className="flex items-center justify-between text-[11px]">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sectionPlanes.enableY !== false}
                    disabled={!sectionPlanes.enabled}
                    onChange={e => setSectionPlanes(prev => ({ ...prev, enableY: e.target.checked }))}
                    className="rounded border-[#1f1f1f] bg-[#000000] text-emerald-500"
                  />
                  <span className="text-emerald-400 font-medium">Y-Cut (Elevation)</span>
                </label>
                <span className="text-gray-400 font-mono">{sectionPlanes.y.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                step="0.5"
                value={sectionPlanes.y}
                disabled={!sectionPlanes.enabled || sectionPlanes.enableY === false}
                onChange={e => setSectionPlanes(prev => ({ ...prev, y: parseFloat(e.target.value) }))}
                className="w-full accent-emerald-400 cursor-pointer disabled:opacity-30"
              />
            </div>

            {/* Z-Cut Controls */}
            <div className="space-y-1.5 p-2.5 rounded bg-[#0a0a0a] border border-[#1f1f1f]">
              <div className="flex items-center justify-between text-[11px]">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sectionPlanes.enableZ}
                    disabled={!sectionPlanes.enabled}
                    onChange={e => setSectionPlanes(prev => ({ ...prev, enableZ: e.target.checked }))}
                    className="rounded border-[#1f1f1f] bg-[#000000] text-sky-500"
                  />
                  <span className="text-sky-400 font-medium">Z-Plane Cut</span>
                </label>
                <span className="text-gray-400 font-mono">{sectionPlanes.z.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min="-20"
                max="20"
                step="0.5"
                value={sectionPlanes.z}
                disabled={!sectionPlanes.enabled || !sectionPlanes.enableZ}
                onChange={e => setSectionPlanes(prev => ({ ...prev, z: parseFloat(e.target.value) }))}
                className="w-full accent-sky-400 cursor-pointer disabled:opacity-30"
              />
            </div>
          </div>
        )}

        {/* MEASURE TAB */}
        {activeTab === 'MEASURE' && (
          <div className="space-y-3 text-xs">
            <button
              onClick={() => setMeasurementMode(!measurementMode)}
              className={`w-full py-1.5 px-2.5 rounded border text-xs font-medium flex items-center justify-center gap-1.5 transition ${
                measurementMode
                  ? 'bg-sky-600 border-sky-500 text-white shadow'
                  : 'bg-[#0a0a0a] border-[#1f1f1f] text-gray-200 hover:border-gray-500'
              }`}
            >
              <Ruler className="w-3.5 h-3.5" />
              <span>{measurementMode ? 'Pick 2 Points in 3D View' : 'Measure 3D Distance Vector'}</span>
            </button>

            <div className="flex items-center justify-between pt-2 border-t border-[#1f1f1f]">
              <span className="text-gray-400 text-[10px] uppercase">Active Measurements</span>
              {measurements.length > 0 && (
                <button onClick={onClearMeasurements} className="text-red-400 hover:underline flex items-center gap-1 text-[10px]">
                  <Trash2 className="w-3 h-3" /> Clear
                </button>
              )}
            </div>

            <div className="space-y-1.5 max-h-[300px] overflow-y-auto">
              {measurements.length > 0 ? (
                measurements.map((m, i) => (
                  <div key={i} className="p-2 rounded bg-[#0a0a0a] border border-[#1f1f1f] space-y-1 text-[11px]">
                    <div className="flex justify-between font-medium text-sky-400">
                      <span>Vector #{i + 1}</span>
                      <span className="font-mono">{m.distance}</span>
                    </div>
                    <div className="grid grid-cols-3 text-[10px] text-gray-400 border-t border-[#1f1f1f] pt-1 font-mono">
                      <span>dx: {m.dx}</span>
                      <span>dy: {m.dy}</span>
                      <span>dz: {m.dz}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center py-6 text-gray-500 text-[11px]">No active vector measurements</p>
              )}
            </div>
          </div>
        )}

        {/* STAAD TAB */}
        {activeTab === 'STAAD' && staadOptions && setStaadOptions && (
          <div className="space-y-1.5 text-xs">
            <label className="text-gray-400 uppercase tracking-wider text-[10px] block mb-1 font-semibold">
              STAAD Structural Controls
            </label>

            <label className="flex items-center justify-between p-2 rounded bg-[#0a0a0a] border border-[#1f1f1f] cursor-pointer hover:border-gray-500">
              <span className="text-gray-300">3D Extruded Cross Sections</span>
              <input
                type="checkbox"
                checked={staadOptions.show3DSolid}
                onChange={e => setStaadOptions(prev => ({ ...prev, show3DSolid: e.target.checked }))}
                className="rounded border-[#1f1f1f] bg-[#000000] text-sky-500"
              />
            </label>

            <label className="flex items-center justify-between p-2 rounded bg-[#1f1f1f] bg-[#0a0a0a] border border-[#1f1f1f] cursor-pointer hover:border-gray-500">
              <span className="text-gray-300">Steel Gusset Connection Plates</span>
              <input
                type="checkbox"
                checked={staadOptions.showNodes}
                onChange={e => setStaadOptions(prev => ({ ...prev, showNodes: e.target.checked }))}
                className="rounded border-[#1f1f1f] bg-[#000000] text-sky-500"
              />
            </label>

            <label className="flex items-center justify-between p-2 rounded bg-[#0a0a0a] border border-[#1f1f1f] cursor-pointer hover:border-gray-500">
              <span className="text-gray-300">Baseplates & Concrete Footings</span>
              <input
                type="checkbox"
                checked={staadOptions.showSupports}
                onChange={e => setStaadOptions(prev => ({ ...prev, showSupports: e.target.checked }))}
                className="rounded border-[#1f1f1f] bg-[#000000] text-sky-500"
              />
            </label>

            <label className="flex items-center justify-between p-2 rounded bg-[#0a0a0a] border border-[#1f1f1f] cursor-pointer hover:border-gray-500">
              <span className="text-gray-300">Load Force Vectors</span>
              <input
                type="checkbox"
                checked={staadOptions.showLoads}
                onChange={e => setStaadOptions(prev => ({ ...prev, showLoads: e.target.checked }))}
                className="rounded border-[#1f1f1f] bg-[#000000] text-sky-500"
              />
            </label>
          </div>
        )}
      </div>
    </aside>
  );
}
