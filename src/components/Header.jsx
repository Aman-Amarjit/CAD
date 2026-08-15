import React, { useRef } from 'react';
import { FolderOpen, Camera, HelpCircle, FileText } from 'lucide-react';
import { SAMPLE_MODELS_LIST } from '../samples/sampleFiles';

export default function Header({
  activeFile,
  activeSoftware,
  onLoadSample,
  onFileUpload,
  onExportSnapshot,
  onToggleHelp
}) {
  const fileInputRef = useRef(null);

  const handleFileChange = e => {
    const file = e.target.files?.[0];
    if (file && onFileUpload) {
      onFileUpload(file);
    }
    e.target.value = ''; // Reset input value so re-selecting any file triggers onChange
  };

  return (
    <header className="h-11 bg-[#000000] border-b border-[#1f1f1f] px-3.5 flex items-center justify-between z-20 text-xs font-sans select-none">
      {/* Left: Application Branding */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-[#1f1f1f] flex items-center justify-center text-gray-300">
            <FileText className="w-3.5 h-3.5" />
          </div>
          <span className="font-semibold text-gray-200 tracking-tight text-xs">
            3D CAD & BIM Viewer
          </span>
        </div>

        <div className="h-3.5 w-px bg-[#1f1f1f] hidden sm:block" />

        {/* Active File Name */}
        <div className="hidden sm:flex items-center gap-2 font-mono text-[11px]">
          <span className="text-gray-400">File:</span>
          <span className="text-gray-200 font-medium truncate max-w-[200px]">{activeFile?.name || 'Untitled'}</span>
          <span className="px-1.5 py-0.5 rounded bg-[#0f0f0f] border border-[#1f1f1f] text-sky-400 text-[10px]">
            {activeSoftware}
          </span>
        </div>
      </div>

      {/* Center: Open File & Sample Loader */}
      <div className="flex items-center gap-2">
        <select
          onChange={e => {
            const sample = SAMPLE_MODELS_LIST.find(s => s.id === e.target.value);
            if (sample && onLoadSample) onLoadSample(sample);
          }}
          className="bg-[#0f0f0f] border border-[#1f1f1f] text-gray-200 text-xs rounded px-2.5 py-1 font-mono focus:outline-none focus:border-sky-500 hover:border-gray-500 cursor-pointer"
        >
          <option value="" disabled selected>
            Load Sample Structural Model...
          </option>
          {SAMPLE_MODELS_LIST.map(sample => (
            <option key={sample.id} value={sample.id}>
              {sample.name} ({sample.software})
            </option>
          ))}
        </select>

        <input
          ref={fileInputRef}
          type="file"
          accept=".std,.dxf,.stl,.obj,.glb,.gltf,.ifc,.x_t,.x_b,.zip"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium text-xs px-3 py-1 rounded transition shadow-sm font-sans cursor-pointer"
        >
          <FolderOpen className="w-3.5 h-3.5" />
          <span>Open File / Zip / Parasolid</span>
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-1">
        <button
          onClick={onExportSnapshot}
          title="Export Canvas PNG Snapshot"
          className="p-1.5 text-gray-400 hover:text-gray-200 hover:bg-[#0f0f0f] rounded transition border border-transparent hover:border-[#1f1f1f] cursor-pointer"
        >
          <Camera className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={onToggleHelp}
          title="Help & Manual"
          className="p-1.5 text-gray-400 hover:text-gray-200 hover:bg-[#0f0f0f] rounded transition border border-transparent hover:border-[#1f1f1f] cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}
