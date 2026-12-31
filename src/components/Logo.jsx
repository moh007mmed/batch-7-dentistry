import React from 'react';

export default function Batch7Logo({ light = false }) {
  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm ${
          light
            ? 'bg-white/15 border border-white/25'
            : 'bg-gradient-to-br from-[#0B2B45] to-[#16A6A1]'
        }`}
      >
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
          <path
            d="M11 8.5C13.5 7 16 8.2 18 9.2C20 8.2 22.5 7 25 8.5C28.2 10.5 28.5 16 26.2 20.5C24.7 23.5 24 27.5 22.2 28.5C20.5 29.4 19.8 26.5 19 23.5C18.6 22 17.4 22 17 23.5C16.2 26.5 15.5 29.4 13.8 28.5C12 27.5 11.3 23.5 9.8 20.5C7.5 16 7.8 10.5 11 8.5Z"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="15.5" r="2.2" fill="#5EEAD4" />
        </svg>
      </div>
      <div className="leading-tight">
        <div
          className={`font-extrabold text-sm sm:text-base tracking-tight ${
            light ? 'text-white' : 'text-[#0B2B45]'
          }`}
        >
          Batch 7 <span className="text-[#16A6A1]">Dentistry</span>
        </div>
        <div
          className={`text-[10px] font-medium hidden sm:block ${
            light ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          University of Kordofan
        </div>
      </div>
    </div>
  );
}
