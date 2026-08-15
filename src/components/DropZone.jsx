import React, { useState, useEffect } from 'react';
import { Upload } from 'lucide-react';

export default function DropZone({ onDropFile, children }) {
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handleDragOver = e => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(true);
    };

    const handleDragLeave = e => {
      e.preventDefault();
      e.stopPropagation();
      if (e.target === document.documentElement || e.clientX === 0 || e.clientY === 0) {
        setIsDragging(false);
      }
    };

    const handleDrop = e => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const files = e.dataTransfer?.files;
      if (files && files.length > 0 && onDropFile) {
        onDropFile(files[0]);
      }
    };

    window.addEventListener('dragover', handleDragOver);
    window.addEventListener('dragleave', handleDragLeave);
    window.addEventListener('drop', handleDrop);

    return () => {
      window.removeEventListener('dragover', handleDragOver);
      window.removeEventListener('dragleave', handleDragLeave);
      window.removeEventListener('drop', handleDrop);
    };
  }, [onDropFile]);

  return (
    <div className="relative w-full h-full">
      {children}

      {isDragging && (
        <div className="absolute inset-0 z-50 bg-[#000000]/95 border-2 border-dashed border-sky-500 flex flex-col items-center justify-center text-center p-6 select-none">
          <div className="w-14 h-14 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-400 mb-3">
            <Upload className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-bold text-gray-100 font-sans mb-1">Drop CAD / BIM / Parasolid / Zip File to Open</h2>
          <p className="text-xs text-gray-400 font-mono">
            Supported extensions: .x_t, .x_b, .zip, .std, .dxf, .stl, .obj, .glb, .ifc
          </p>
        </div>
      )}
    </div>
  );
}
