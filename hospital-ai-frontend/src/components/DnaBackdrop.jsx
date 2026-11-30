import React from 'react'

export default function DnaBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Soft ambient cream & sage gradient glow */}
      <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-[#DAD7CD]/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[620px] h-[620px] rounded-full bg-[#A3B18A]/25 blur-3xl" />

      {/* Sweeping diagonal DNA double-helix graphic in top-right */}
      <svg
        viewBox="0 0 900 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -top-10 -right-16 w-[760px] max-w-[80vw] opacity-45 select-none"
      >
        <defs>
          <linearGradient id="dnaStrandA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DAD7CD" stopOpacity="0.3" />
            <stop offset="45%" stopColor="#588157" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#344E41" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="dnaStrandB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DAD7CD" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#A3B18A" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#588157" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        <g transform="rotate(-14 450 210)">
          {[80, 130, 180, 230, 280, 330, 380, 430, 480, 530, 580, 630, 680, 730, 780].map((x, idx) => {
            const waveA = 200 + Math.sin(x * 0.017) * 62
            const waveB = 200 - Math.sin(x * 0.017) * 62
            return (
              <g key={idx}>
                <line
                  x1={x}
                  y1={waveA}
                  x2={x}
                  y2={waveB}
                  stroke="#A3B18A"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx={x} cy={waveA} r="4.5" fill="#588157" fillOpacity="0.45" />
                <circle cx={x} cy={waveB} r="4.5" fill="#344E41" fillOpacity="0.38" />
              </g>
            )
          })}

          <path
            d="M 40 230 Q 120 110, 220 200 T 400 200 T 580 200 T 760 200 T 880 180"
            stroke="url(#dnaStrandA)"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="M 40 170 Q 120 290, 220 200 T 400 200 T 580 200 T 760 200 T 880 220"
            stroke="url(#dnaStrandB)"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
    </div>
  )
}
