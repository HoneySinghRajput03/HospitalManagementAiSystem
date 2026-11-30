import React from 'react'

export default function FloatingAiMascot({ onOpenAi }) {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Speech Bubble Prompt */}
      <button
        type="button"
        onClick={() => onOpenAi('')}
        className="mb-1.5 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#DAD7CD] shadow-md text-xs font-bold text-[#344E41] hover:border-[#588157] hover:text-[#588157] transition-all animate-float-gentle"
      >
        <span className="w-2 h-2 rounded-full bg-[#588157] animate-pulse" />
        <span>Need help? Ask AI!</span>
      </button>

      {/* Stylized Medical Robot Mascot */}
      <button
        type="button"
        onClick={() => onOpenAi('')}
        aria-label="Open Hospital AI Assistant"
        className="group relative flex items-center justify-center focus:outline-none"
      >
        <div className="relative w-20 h-20 transition-transform duration-200 group-hover:scale-105 active:scale-95 drop-shadow-lg">
          <svg viewBox="0 0 110 120" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Soft ground shadow */}
            <ellipse cx="52" cy="112" rx="28" ry="5" fill="#344E41" fillOpacity="0.18" />

            {/* Robot Legs */}
            <rect x="38" y="92" width="10" height="14" rx="5" fill="#DAD7CD" stroke="#588157" strokeWidth="1.5" />
            <rect x="56" y="92" width="10" height="14" rx="5" fill="#DAD7CD" stroke="#588157" strokeWidth="1.5" />
            <ellipse cx="43" cy="107" rx="8" ry="4" fill="#344E41" />
            <ellipse cx="61" cy="107" rx="8" ry="4" fill="#344E41" />

            {/* Left waving arm */}
            <path d="M27 68 C17 64, 15 54, 19 48" stroke="#A3B18A" strokeWidth="7" strokeLinecap="round" />
            <circle cx="19" cy="47" r="5" fill="#F8F7F2" stroke="#588157" strokeWidth="1.5" />

            {/* Right arm holding medical kit */}
            <path d="M77 68 C86 72, 87 82, 83 88" stroke="#A3B18A" strokeWidth="7" strokeLinecap="round" />
            <rect x="76" y="84" width="16" height="13" rx="3" fill="#588157" stroke="#344E41" strokeWidth="1.5" />
            <path d="M84 88 V93 M81.5 90.5 H86.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />

            {/* Torso */}
            <rect x="30" y="60" width="44" height="35" rx="14" fill="#ffffff" stroke="#DAD7CD" strokeWidth="2" />
            <rect x="42" y="69" width="20" height="14" rx="4" fill="#F8F7F2" stroke="#A3B18A" strokeWidth="1.2" />
            <path d="M52 72.5 V79.5 M48.5 76 H55.5" stroke="#588157" strokeWidth="2" strokeLinecap="round" />

            {/* Head */}
            <rect x="24" y="20" width="56" height="40" rx="18" fill="#ffffff" stroke="#DAD7CD" strokeWidth="2" />

            {/* Medical Cap */}
            <path d="M36 20 C36 12, 68 12, 68 20 Z" fill="#F8F7F2" stroke="#A3B18A" strokeWidth="1.5" />
            <path d="M52 13 V19 M49 16 H55" stroke="#588157" strokeWidth="2" strokeLinecap="round" />

            {/* Visor Screen */}
            <rect x="31" y="28" width="42" height="24" rx="10" fill="#344E41" />
            {/* Friendly Eyes */}
            <circle cx="43" cy="39" r="3.8" fill="#A3B18A" />
            <circle cx="61" cy="39" r="3.8" fill="#A3B18A" />
            <circle cx="44" cy="37.8" r="1.2" fill="#F8F7F2" />
            <circle cx="62" cy="37.8" r="1.2" fill="#F8F7F2" />
            {/* Smile */}
            <path d="M47 45 Q52 48.5 57 45" stroke="#DAD7CD" strokeWidth="1.8" strokeLinecap="round" fill="none" />

            {/* Side Ear Pods */}
            <rect x="19" y="34" width="5" height="12" rx="2.5" fill="#588157" />
            <rect x="80" y="34" width="5" height="12" rx="2.5" fill="#588157" />
          </svg>

          {/* Circular AI Badge */}
          <span className="absolute right-0 bottom-5 w-6 h-6 rounded-full bg-[#344E41] text-white text-[9px] font-extrabold flex items-center justify-center shadow-md ring-2 ring-white">
            AI
          </span>
        </div>
      </button>
    </div>
  )
}
