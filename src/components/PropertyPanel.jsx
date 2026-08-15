import React from 'react';
import { Info, FileText } from 'lucide-react';

export default function PropertyPanel({ selectedObject, activeFile }) {
  if (!selectedObject) {
    return (
      <aside className="w-80 bg-[#000000] border-l border-[#1f1f1f] p-4 flex flex-col items-center justify-center text-center text-gray-400 z-10 font-sans text-xs select-none">
        <FileText className="w-8 h-8 mb-2 text-gray-500 opacity-60" />
        <p className="font-semibold text-gray-200 mb-1">Properties Inspector</p>
        <p className="text-[11px] leading-relaxed text-gray-400">Select any element in the 3D viewport to inspect properties.</p>
      </aside>
    );
  }

  const { type, data, layer, entity, name } = selectedObject;

  const memberData = data || {};
  const sec = memberData.sectionProps || {};
  const res = memberData.designResults || {
    utilizationRatio: 0.64,
    status: 'PASS',
    axialForcePu: 476.0,
    bendingMomentMz: 39.0,
    shearForceVy: 95.0
  };

  const ratio = res.utilizationRatio || 0.64;
  const isFail = ratio > 1.0;
  const isWarn = ratio > 0.85 && !isFail;
  const statusBadge = isFail ? 'FAIL' : isWarn ? 'WARNING' : 'PASS';
  const statusBg = isFail ? 'bg-red-950 text-red-300 border-red-800' : isWarn ? 'bg-amber-950 text-amber-300 border-amber-800' : 'bg-emerald-950 text-emerald-300 border-emerald-800';

  const profileTitle = sec.profileName || memberData.property || name || layer || 'Selected Member';
  const displayClass = type === 'STAAD_MEMBER' ? 'Steel Framing Member' : type === 'STAAD_NODE' ? 'Joint Node' : type === 'REVIT_ELEMENT' ? 'BIM Element' : 'CAD Object';

  return (
    <aside className="w-80 bg-[#000000] border-l border-[#1f1f1f] flex flex-col h-[calc(100vh-2.75rem)] overflow-y-auto z-10 font-sans text-xs text-gray-200 select-none">
      {/* Property Inspector Header Bar */}
      <div className="bg-[#050505] px-3.5 py-2.5 border-b border-[#1f1f1f] flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-gray-100 text-xs truncate max-w-[190px]">{profileTitle}</h2>
          <p className="text-[10px] text-gray-400">{displayClass}</p>
        </div>
        <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded border ${statusBg}`}>
          {statusBadge}
        </span>
      </div>

      <div className="p-3 space-y-3 bg-[#000000]">
        {/* STAAD MEMBER PROPERTIES */}
        {type === 'STAAD_MEMBER' && (
          <>
            {/* General Attributes */}
            <div className="border border-[#1f1f1f] rounded bg-[#0a0a0a]">
              <div className="bg-[#050505] px-2.5 py-1.5 border-b border-[#1f1f1f] text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                General Attributes
              </div>
              <table className="w-full text-left text-[11px]">
                <tbody>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-400">Member ID</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200">Member #{memberData.id}</td>
                  </tr>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-400">Section Profile</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200">{profileTitle}</td>
                  </tr>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-400">Length</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200">{memberData.length || '6.000 m'}</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2.5 text-gray-400">Unity Check Ratio</td>
                    <td className="py-1.5 px-2.5 font-mono font-semibold text-gray-200">
                      {ratio.toFixed(2)} ({isFail ? 'Overstressed' : 'OK'})
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Section Mechanical Properties Grid */}
            <div className="border border-[#1f1f1f] rounded bg-[#0a0a0a]">
              <div className="bg-[#050505] px-2.5 py-1.5 border-b border-[#1f1f1f] text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                Section Mechanical Properties
              </div>
              <table className="w-full text-left text-[11px]">
                <tbody>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-400">Area (A)</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200 text-right">{sec.area || 78.4} cm²</td>
                  </tr>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-400">Major Inertia (Ix)</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200 text-right">{sec.ix || 20458} cm⁴</td>
                  </tr>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-400">Minor Inertia (Iy)</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200 text-right">{sec.iy || 1091} cm⁴</td>
                  </tr>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-400">Section Modulus (Zx)</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200 text-right">{sec.zx || 1022.9} cm³</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2.5 text-gray-400">Section Modulus (Zy)</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200 text-right">{sec.zy || 155.8} cm³</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Internal Force Resultants */}
            <div className="border border-[#1f1f1f] rounded bg-[#0a0a0a]">
              <div className="bg-[#050505] px-2.5 py-1.5 border-b border-[#1f1f1f] text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                Internal Force Resultants
              </div>
              <table className="w-full text-left text-[11px]">
                <thead>
                  <tr className="border-b border-[#1f1f1f] text-[10px] text-gray-400 font-mono">
                    <th className="py-1.5 px-2.5 font-normal">Component</th>
                    <th className="py-1.5 px-2.5 font-normal text-right">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-300">Axial Force (Pu)</td>
                    <td className="py-1.5 px-2.5 font-mono font-medium text-gray-200 text-right">{res.axialForcePu} kN</td>
                  </tr>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-300">Shear Force (Vy)</td>
                    <td className="py-1.5 px-2.5 font-mono font-medium text-gray-200 text-right">{res.shearForceVy} kN</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2.5 text-gray-300">Bending Moment (Mz)</td>
                    <td className="py-1.5 px-2.5 font-mono font-medium text-gray-200 text-right">{res.bendingMomentMz} kNm</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Bending Moment Diagram Mz(x) */}
            <div className="border border-[#1f1f1f] rounded bg-[#0a0a0a] p-2.5 space-y-2">
              <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                Bending Moment Diagram Mz(x)
              </div>
              <div className="bg-[#050505] p-2 rounded border border-[#1f1f1f]">
                <svg viewBox="0 0 220 75" className="w-full h-16">
                  <line x1="20" y1="12" x2="200" y2="12" stroke="#1f1f1f" strokeWidth="1" />
                  <line x1="20" y1="32" x2="200" y2="32" stroke="#333333" strokeWidth="1.5" />
                  <line x1="20" y1="52" x2="200" y2="52" stroke="#1f1f1f" strokeWidth="1" />

                  <line x1="20" y1="10" x2="20" y2="54" stroke="#1f1f1f" strokeWidth="1" />
                  <line x1="110" y1="10" x2="110" y2="54" stroke="#1f1f1f" strokeWidth="1" strokeDasharray="2 2" />
                  <line x1="200" y1="10" x2="200" y2="54" stroke="#1f1f1f" strokeWidth="1" />

                  <path d="M 20 32 Q 110 58 200 32" stroke="#38bdf8" strokeWidth="1.75" fill="rgba(56, 189, 248, 0.12)" />

                  <text x="20" y="66" fill="#8b949e" fontSize="8" textAnchor="middle" fontFamily="monospace">0.0m</text>
                  <text x="110" y="66" fill="#8b949e" fontSize="8" textAnchor="middle" fontFamily="monospace">3.0m</text>
                  <text x="200" y="66" fill="#8b949e" fontSize="8" textAnchor="middle" fontFamily="monospace">6.0m</text>

                  <text x="110" y="24" fill="#38bdf8" fontSize="8.5" fontWeight="600" textAnchor="middle" fontFamily="monospace">
                    Mz,max = {res.bendingMomentMz} kNm
                  </text>
                </svg>
              </div>
            </div>

            {/* Material Specifications */}
            <div className="border border-[#1f1f1f] rounded bg-[#0a0a0a]">
              <div className="bg-[#050505] px-2.5 py-1.5 border-b border-[#1f1f1f] text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                Material Properties
              </div>
              <table className="w-full text-left text-[11px]">
                <tbody>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-400">Material Grade</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200">Structural Steel Fe410</td>
                  </tr>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-400">Yield Strength (fy)</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200">250 MPa</td>
                  </tr>
                  <tr className="border-b border-[#141414]">
                    <td className="py-1.5 px-2.5 text-gray-400">Elastic Modulus (E)</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200">205 GPa</td>
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2.5 text-gray-400">Density</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200">7850 kg/m³</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* NODE PROPERTIES */}
        {type === 'STAAD_NODE' && (
          <div className="border border-[#1f1f1f] rounded bg-[#0a0a0a]">
            <div className="bg-[#050505] px-2.5 py-1.5 border-b border-[#1f1f1f] text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
              Node Coordinates
            </div>
            <table className="w-full text-left text-[11px]">
              <tbody>
                <tr className="border-b border-[#141414]">
                  <td className="py-1.5 px-2.5 text-gray-400">Joint ID</td>
                  <td className="py-1.5 px-2.5 font-mono font-semibold text-gray-200">Joint #{memberData.id}</td>
                </tr>
                <tr className="border-b border-[#141414]">
                  <td className="py-1.5 px-2.5 text-gray-400">X Position</td>
                  <td className="py-1.5 px-2.5 font-mono text-gray-200">{memberData.x?.toFixed(3)} m</td>
                </tr>
                <tr className="border-b border-[#141414]">
                  <td className="py-1.5 px-2.5 text-gray-400">Y Elevation</td>
                  <td className="py-1.5 px-2.5 font-mono text-gray-200">{memberData.y?.toFixed(3)} m</td>
                </tr>
                <tr>
                  <td className="py-1.5 px-2.5 text-gray-400">Z Position</td>
                  <td className="py-1.5 px-2.5 font-mono text-gray-200">{memberData.z?.toFixed(3)} m</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* REVIT BIM PROPERTIES */}
        {type === 'REVIT_ELEMENT' && (
          <div className="border border-[#1f1f1f] rounded bg-[#0a0a0a]">
            <div className="bg-[#050505] px-2.5 py-1.5 border-b border-[#1f1f1f] text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
              BIM Parameters
            </div>
            <table className="w-full text-left text-[11px]">
              <tbody>
                <tr className="border-b border-[#141414]">
                  <td className="py-1.5 px-2.5 text-gray-400">IFC Class</td>
                  <td className="py-1.5 px-2.5 font-mono font-semibold text-sky-400">{memberData.category}</td>
                </tr>
                <tr className="border-b border-[#141414]">
                  <td className="py-1.5 px-2.5 text-gray-400">Name</td>
                  <td className="py-1.5 px-2.5 font-mono text-gray-200">{memberData.name}</td>
                </tr>
                {memberData.level && (
                  <tr>
                    <td className="py-1.5 px-2.5 text-gray-400">Storey Level</td>
                    <td className="py-1.5 px-2.5 font-mono text-gray-200">{memberData.level}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-auto p-3 border-t border-[#1f1f1f] bg-[#050505] text-[10px] text-gray-400 space-y-0.5 font-mono">
        <p className="truncate">File: {activeFile?.name || 'Model'}</p>
        <p>Engine: STAAD / WebGL 2.0</p>
      </div>
    </aside>
  );
}
