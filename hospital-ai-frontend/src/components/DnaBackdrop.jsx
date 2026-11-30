import React from 'react'

export default function DnaBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Soft ambient cream & sage radial glows */}
      <div className="absolute -top-36 -left-36 w-[520px] h-[520px] rounded-full bg-[#DAD7CD]/45 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[620px] h-[620px] rounded-full bg-[#A3B18A]/25 blur-3xl" />

      {/* Subtle architectural dot matrix in top-right */}
      <svg
        className="absolute top-0 right-0 w-[560px] h-[360px] opacity-35 select-none"
        viewBox="0 0 560 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="sageDotGrid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="#A3B18A" fillOpacity="0.55" />
          </pattern>
          <radialGradient id="dotFade" cx="75%" cy="22%" r="68%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <mask id="dotMask">
            <rect width="560" height="360" fill="url(#dotFade)" />
          </mask>
        </defs>
        <rect width="560" height="360" fill="url(#sageDotGrid)" mask="url(#dotMask)" />
      </svg>

      {/* Flowing organic contour waves + subtle clinical pulse accent */}
      <svg
        viewBox="0 0 960 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -top-8 -right-12 w-[820px] max-w-[85vw] opacity-55 select-none"
      >
        <defs>
          <linearGradient id="sageRibbonA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DAD7CD" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#A3B18A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#588157" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="sageRibbonB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#588157" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#A3B18A" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#DAD7CD" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Layered organic contour curves */}
        <path
          d="M 160 -20 C 310 120, 460 30, 620 130 C 760 218, 860 120, 990 190"
          stroke="url(#sageRibbonA)"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M 120 20 C 290 165, 450 70, 625 168 C 770 250, 875 155, 1000 225"
          stroke="url(#sageRibbonB)"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M 210 -40 C 350 90, 495 0, 645 96 C 780 182, 880 86, 1005 152"
          stroke="#A3B18A"
          strokeOpacity="0.32"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M 270 -50 C 400 65, 535 -20, 675 68 C 795 144, 895 55, 1010 116"
          stroke="#588157"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Soft concentric sage arcs */}
        <circle cx="810" cy="110" r="145" stroke="#DAD7CD" strokeOpacity="0.6" strokeWidth="1.5" />
        <circle cx="810" cy="110" r="105" stroke="#A3B18A" strokeOpacity="0.38" strokeWidth="1.5" strokeDasharray="6 8" />
        <circle cx="810" cy="110" r="64" fill="#A3B18A" fillOpacity="0.08" stroke="#588157" strokeOpacity="0.22" strokeWidth="1.2" />

        {/* Minimalist calm heartbeat pulse line */}
        <path
          d="M 650 112 H 742 L 758 84 L 776 140 L 796 70 L 814 132 L 828 112 H 925"
          stroke="#588157"
          strokeOpacity="0.32"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
