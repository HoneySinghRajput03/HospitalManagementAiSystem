import React from 'react'
import { User, ClipboardList, ShieldCheck, Stethoscope, UserCircle } from 'lucide-react'

const ROLES = [
  { id: 'patient', label: 'Patient', icon: User },
  { id: 'desk', label: 'Registration Desk', icon: ClipboardList },
  { id: 'admin', label: 'Admin', icon: ShieldCheck },
  { id: 'doctor', label: 'Doctor', icon: Stethoscope },
]

export default function PortalHeader({
  activeRole,
  onSelectRole,
  subTabs,
  activeSubTab,
  onSelectSubTab,
  rightAction,
}) {
  return (
    <header className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-3 space-y-5">
      {/* Top Bar: Ornate Hospital Logo + Dark Forest Navigation Role Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Brand Emblem */}
        <button
          type="button"
          onClick={() => onSelectRole('patient')}
          className="flex items-center gap-3.5 text-left group w-fit"
        >
          <div className="w-11 h-11 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 drop-shadow-sm">
            <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="headerCrestGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#344E41" />
                  <stop offset="100%" stopColor="#588157" />
                </linearGradient>
              </defs>
              <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#headerCrestGrad)" />
              <rect x="6.5" y="6.5" width="51" height="51" rx="13.5" stroke="#A3B18A" strokeOpacity="0.45" strokeWidth="1.5" />
              <path
                d="M27 17C27 15.3431 28.3431 14 30 14H34C35.6569 14 37 15.3431 37 17V27H47C48.6569 27 50 28.3431 50 30V34C50 35.6569 48.6569 37 47 37H37V47C37 48.6569 35.6569 50 34 50H30C28.3431 50 27 48.6569 27 47V37H17C15.3431 37 14 35.6569 14 34V30C14 28.3431 15.3431 27 17 27H27V17Z"
                fill="#F8F7F2"
              />
              <path
                d="M16 32H24L27.5 25L31.5 39L35.5 27.5L38.5 32H48"
                stroke="#588157"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="leading-none">
            <span className="font-editorial text-2xl font-bold text-[#344E41] tracking-tight block">
              CityCare
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.26em] text-[#588157] mt-1 block">
              MULTISPECIALITY HOSPITAL
            </span>
          </div>
        </button>

        {/* Role Switcher Navigation Bar - Dark Forest Green */}
        <nav
          aria-label="Portal Role Switcher"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-[#344E41] border border-[#2A3F35] shadow-md"
        >
          {ROLES.map((role) => {
            const Icon = role.icon
            const isActive = activeRole === role.id
            return (
              <button
                key={role.id}
                type="button"
                onClick={() => onSelectRole(role.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#588157] text-white shadow-sm'
                    : 'text-[#DAD7CD] hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{role.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Sub-Navigation Pills Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {subTabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeSubTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectSubTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-[#588157] text-white shadow-md shadow-[#344E41]/15'
                    : 'bg-white hover:bg-[#F8F7F2] text-[#344E41] border border-[#DAD7CD] shadow-xs'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {rightAction && (
          <button
            type="button"
            onClick={rightAction.onClick}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
              rightAction.active
                ? 'bg-[#588157] text-white border-[#588157] shadow-md'
                : 'bg-white hover:bg-[#F8F7F2] text-[#344E41] border-[#DAD7CD] shadow-xs'
            }`}
          >
            <span className="w-6 h-6 rounded-full bg-[#344E41] text-white flex items-center justify-center text-[11px] font-bold">
              <UserCircle className="w-4 h-4" />
            </span>
            <span>{rightAction.label}</span>
          </button>
        )}
      </div>
    </header>
  )
}
