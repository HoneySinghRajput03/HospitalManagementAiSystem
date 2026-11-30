import React, { useState } from 'react'
import { Hospital, Bot, Users, Menu, X, PhoneCall } from 'lucide-react'

export default function Navbar({ onOpenAi, onOpenAdmin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-22">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-teal-700 via-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-teal-600/25 shrink-0">
              <Hospital className="w-5 h-5 sm:w-6.5 sm:h-6.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-extrabold text-lg sm:text-2xl tracking-tight text-slate-900">
                  CityCare
                </span>
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-teal-50 text-teal-700 border border-teal-200/80 px-1.5 sm:px-2 py-0.5 rounded-md">
                  Hospital
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block tracking-normal mt-0.5">
                Multispeciality Healthcare & Clinical AI
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links with clean pill hover */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2 text-sm font-semibold text-slate-600">
            <a 
              href="#home" 
              className="px-3.5 py-2 rounded-xl text-teal-800 bg-teal-50/70 border border-teal-200/50 hover:bg-teal-100/60 transition-all"
            >
              Home
            </a>
            <a 
              href="#departments" 
              className="px-3.5 py-2 rounded-xl hover:text-slate-900 hover:bg-slate-100/80 transition-all"
            >
              Departments
            </a>
            <a 
              href="#doctors" 
              className="px-3.5 py-2 rounded-xl hover:text-slate-900 hover:bg-slate-100/80 transition-all"
            >
              Our Doctors
            </a>
            <a 
              href="#services" 
              className="px-3.5 py-2 rounded-xl hover:text-slate-900 hover:bg-slate-100/80 transition-all"
            >
              Services & OPD
            </a>
            <a 
              href="#about" 
              className="px-3.5 py-2 rounded-xl hover:text-slate-900 hover:bg-slate-100/80 transition-all"
            >
              About Us
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3.5">
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100/90 hover:bg-slate-200/90 border border-slate-200 shadow-xs transition-all active:scale-95"
            >
              <Users className="w-4 h-4 text-slate-600" />
              <span>Staff Portal</span>
            </button>

            <button
              onClick={onOpenAi}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 shadow-md shadow-teal-600/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              <Bot className="w-4 h-4" />
              <span>Ask Hospital AI</span>
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={onOpenAi}
              className="p-2.5 rounded-xl bg-teal-600 text-white shadow-sm flex items-center gap-1.5 text-xs font-bold"
              title="Ask AI"
            >
              <Bot className="w-4 h-4" />
              <span>AI</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 hover:bg-slate-100 border border-slate-200"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-slate-200/90 bg-white/98 backdrop-blur-lg px-5 py-5 space-y-3.5 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-bold text-teal-800 bg-teal-50"
            >
              Home
            </a>
            <a
              href="#departments"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Specialized Departments
            </a>
            <a
              href="#doctors"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Verified Doctors Directory
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              OPD & Patient Guidelines
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              About Hospital
            </a>
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAdmin(); }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 shadow-xs"
            >
              <Users className="w-4 h-4 text-slate-600" />
              <span>Open Staff & Patient Portal</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAi(); }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-teal-600 to-emerald-600 shadow-md shadow-teal-600/30"
            >
              <Bot className="w-4 h-4" />
              <span>Launch Hospital AI Assistant</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
