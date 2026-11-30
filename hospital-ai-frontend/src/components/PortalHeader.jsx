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
          className="flex items-center gap-3 text-left group w-fit"
        >
          <div className="w-12 h-12 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
            <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M32 8C26 8 23 13 26 20C29 27 35 27 38 20C41 13 38 8 32 8Z"
                stroke="#344E41"
                strokeWidth="2.4"
                fill="#DAD7CD"
                fillOpacity="0.65"
              />
              <path
                d="M32 56C26 56 23 51 26 44C29 37 35 37 38 44C41 51 38 56 32 56Z"
                stroke="#344E41"
                strokeWidth="2.4"
                fill="#DAD7CD"
                fillOpacity="0.65"
              />
              <path
                d="M8 32C8 26 13 23 20 26C27 29 27 35 20 38C13 41 8 38 8 32Z"
                stroke="#344E41"
                strokeWidth="2.4"
                fill="#DAD7CD"
                fillOpacity="0.65"
              />
              <path
                d="M56 32C56 26 51 23 44 26C37 29 37 35 44 38C51 41 56 38 56 32Z"
                stroke="#344E41"
                strokeWidth="2.4"
                fill="#DAD7CD"
                fillOpacity="0.65"
              />
              <path
                d="M15 15C19 11 24 13 26 20C28 27 23 30 17 26C11 22 11 19 15 15Z"
                stroke="#588157"
                strokeWidth="2"
              />
              <path
                d="M49 15C45 11 40 13 38 20C36 27 41 30 47 26C53 22 53 19 49 15Z"
                stroke="#588157"
                strokeWidth="2"
              />
              <path
                d="M15 49C19 53 24 51 26 44C28 37 23 34 17 38C11 42 11 45 15 49Z"
                stroke="#588157"
                strokeWidth="2"
              />
              <path
                d="M49 49C45 53 40 51 38 44C36 37 41 34 47 38C53 42 53 45 49 49Z"
                stroke="#588157"
                strokeWidth="2"
              />
              <circle cx="32" cy="32" r="5" fill="#344E41" />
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
