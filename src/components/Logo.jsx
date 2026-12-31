import React from 'react';

export default function Batch7Logo({ light = false }) {
  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <div
        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center ${
          light ? 'bg-white/15 border border-white/25' : 'bg-[#07408F]'
        }`}
      >
        <svg viewBox="0 0 36 36" className="w-5 h-5" fill="none">
          <path
            d="M11 8.5C13.5 7 16 8.2 18 9.2C20 8.2 22.5 7 25 8.5C28.2 10.5 28.5 16 26.2 20.5C24.7 23.5 24 27.5 22.2 28.5C20.5 29.4 19.8 26.5 19 23.5C18.6 22 17.4 22 17 23.5C16.2 26.5 15.5 29.4 13.8 28.5C12 27.5 11.3 23.5 9.8 20.5C7.5 16 7.8 10.5 11 8.5Z"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="15.5" r="2" fill="#9BE7FF" />
        </svg>
      </div>
      <div className="leading-tight">
        <div
          className={`font-bold text-sm sm:text-base tracking-tight ${
            light ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          Batch 7 <span className={light ? 'text-[#9BE7FF]' : 'text-[#07408F]'}>Dentistry</span>
        </div>
        <div
          className={`text-[10px] font-medium hidden sm:block ${
            light ? 'text-sky-100/75' : 'text-slate-500'
          }`}
        >
          University of Kordofan
        </div>
      </div>
    </div>
  );
}
