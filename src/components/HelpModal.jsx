import React from 'react';
import { X } from 'lucide-react';

export default function HelpModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="bg-[#161b22] border border-[#30363d] rounded-lg max-w-xl w-full p-5 space-y-4 font-mono text-xs text-gray-200">
        <div className="flex items-center justify-between border-b border-[#30363d] pb-3">
          <h2 className="text-sm font-bold text-gray-100">CAD & BIM Formats Documentation</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-200">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          <h3 className="text-[#58a6ff] font-bold text-[11px] uppercase">Supported File Types</h3>

          <div className="space-y-2 text-[11px]">
            <div className="p-2.5 rounded bg-[#21262d] border border-[#30363d]">
              <span className="font-bold text-gray-100">STAAD.Pro (.std)</span>
              <p className="text-gray-400 text-[10px] mt-0.5">
                Structural input format. Parses joint coordinates, member incidences, cross-section profiles (ISMB I-beams, rectangular, circular), supports, and load cases.
              </p>
            </div>

            <div className="p-2.5 rounded bg-[#21262d] border border-[#30363d]">
              <span className="font-bold text-gray-100">AutoCAD (.dxf, .stl, .obj)</span>
              <p className="text-gray-400 text-[10px] mt-0.5">
                DXF 2D/3D entity drawings (3DFace, Polyline, Circle, Line layers) and STL/OBJ 3D solid mesh files exported from AutoCAD.
              </p>
            </div>

            <div className="p-2.5 rounded bg-[#21262d] border border-[#30363d]">
              <span className="font-bold text-gray-100">Revit (.glb, .ifc)</span>
              <p className="text-gray-400 text-[10px] mt-0.5">
                BIM architectural format containing floor slabs, structural columns, walls, glazing, and element parameters.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-[#30363d] flex justify-end">
          <button
            onClick={onClose}
            className="px-3 py-1 bg-[#238636] text-white font-medium rounded hover:bg-[#2ea043] transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
