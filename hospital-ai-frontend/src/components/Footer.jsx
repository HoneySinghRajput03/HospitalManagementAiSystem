import React from 'react'
import { Hospital, Phone, Mail, MapPin, Shield, Bot } from 'lucide-react'

export default function Footer({ onOpenAi, onOpenAdmin }) {
  return (
    <footer id="about" className="bg-[#344E41] text-[#DAD7CD] pt-14 pb-10 border-t border-[#2A3F35]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/15">
          {/* Col 1: About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#588157] flex items-center justify-center text-white shadow-sm">
                <Hospital className="w-5 h-5" />
              </div>
              <div>
                <span className="font-editorial font-bold text-xl tracking-tight text-white">CityCare</span>
                <span className="text-[10px] block text-[#A3B18A] font-bold uppercase tracking-widest">Hospital Indore</span>
              </div>
            </div>
            <p className="text-xs text-[#DAD7CD]/90 leading-relaxed">
              Providing accessible, reliable, and patient-centered healthcare through ethical medical practice, clinical innovation, and AI-assisted care.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs text-white bg-[#588157]/40 border border-[#A3B18A]/50 px-3 py-1 rounded-full">
                <Shield className="w-3.5 h-3.5 text-[#A3B18A]" />
                <span>NABH Accredited • Estd. 2012</span>
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs text-[#DAD7CD]/90">
              <li><a href="#portal-top" className="hover:text-white transition-colors">Patient & Staff Portal</a></li>
              <li><a href="#overview" className="hover:text-white transition-colors">Hospital Overview & Hub</a></li>
              <li><a href="#departments" className="hover:text-white transition-colors">Medical Departments (12)</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">OPD & Visiting Guidelines</a></li>
              <li>
                <button type="button" onClick={onOpenAdmin} className="hover:text-white transition-colors text-left">
                  Admin & Staff Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Key Contacts */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Hospital Contacts</h4>
            <ul className="space-y-2.5 text-xs text-[#DAD7CD]/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A3B18A] shrink-0 mt-0.5" />
                <span>123 Main Road, Indore, Madhya Pradesh, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#A3B18A] shrink-0" />
                <span>Emergency: +91-731-400-1010 (24x7)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#A3B18A] shrink-0" />
                <span>Reception: +91-731-400-1000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#A3B18A] shrink-0" />
                <span>info@citycarehospital.example</span>
              </li>
            </ul>
          </div>

          {/* Col 4: AI Assistant Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">AI Clinical Assistant</h4>
            <p className="text-xs text-[#DAD7CD]/90 leading-relaxed">
              Get immediate answers about medical specialists, departments, OPD schedules, and hospital guidelines 24/7.
            </p>
            <button
              type="button"
              onClick={() => onOpenAi('')}
              className="w-full py-2.5 px-4 bg-[#588157] hover:bg-[#496C48] text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <Bot className="w-4 h-4" />
              <span>Launch AI Assistant</span>
            </button>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A3B18A]">
          <p>© {new Date().getFullYear()} CityCare Multispeciality Hospital. All rights reserved.</p>
          <p>Clinical Care & Patient Information Portal</p>
        </div>
      </div>
    </footer>
  )
}
