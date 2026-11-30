import React from 'react'
import { Clock, Building2, CreditCard, Sparkles } from 'lucide-react'

export default function HospitalInfoSection({ onAskAi }) {
  return (
    <section id="services" className="py-16 sm:py-20 border-t border-[#DAD7CD]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-block text-[11px] font-bold tracking-[0.16em] uppercase text-[#344E41] bg-[#A3B18A]/25 border border-[#A3B18A]/70 px-3.5 py-1 rounded-full">
            Patient Guidelines & Timings
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#344E41] tracking-tight">
            Visiting Hours, OPD & Facilities
          </h2>
          <p className="text-[#4A5A51] text-sm sm:text-base leading-relaxed">
            Essential operational handbook information extracted directly from CityCare's knowledge base.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-[#DAD7CD] shadow-xs flex flex-col justify-between hover:border-[#A3B18A] transition-all">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] text-[#588157] flex items-center justify-center mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-editorial font-bold text-[#344E41] text-xl mb-3">OPD Consultation Hours</h3>
              <ul className="space-y-2 text-xs text-[#4A5A51] leading-relaxed">
                <li><strong className="text-[#344E41]">Morning Shift:</strong> 09:00 AM – 01:00 PM (Mon to Sat)</li>
                <li><strong className="text-[#344E41]">Evening Shift:</strong> 04:00 PM – 08:00 PM (Mon to Sat)</li>
                <li><strong className="text-[#344E41]">Sunday OPD:</strong> 10:00 AM – 01:00 PM (Selected Specialists)</li>
                <li><strong className="text-[#344E41]">Emergency & Trauma:</strong> Open 24 Hours, 7 Days a Week</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onAskAi('What are the exact OPD consultation hours and registration fees?')}
              className="mt-5 pt-3 border-t border-[#DAD7CD]/70 text-xs font-bold text-[#588157] hover:text-[#344E41] text-left flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI about OPD booking</span>
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#DAD7CD] shadow-xs flex flex-col justify-between hover:border-[#A3B18A] transition-all">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] text-[#344E41] flex items-center justify-center mb-4">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-editorial font-bold text-[#344E41] text-xl mb-3">Inpatient Visiting Policy</h3>
              <ul className="space-y-2 text-xs text-[#4A5A51] leading-relaxed">
                <li><strong className="text-[#344E41]">General Wards:</strong> 04:30 PM – 06:30 PM (Daily)</li>
                <li><strong className="text-[#344E41]">ICU / CCU:</strong> 11:00 AM – 12:00 PM & 05:00 PM – 06:00 PM</li>
                <li><strong className="text-[#344E41]">Visitor Pass:</strong> 1 Attendant Pass + 1 Visitor Pass provided</li>
                <li><strong className="text-[#344E41]">Hygiene:</strong> Hand sanitization mandatory prior to ICU entry</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onAskAi('What are the patient visiting rules and ICU visiting hours?')}
              className="mt-5 pt-3 border-t border-[#DAD7CD]/70 text-xs font-bold text-[#588157] hover:text-[#344E41] text-left flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI about visitor pass rules</span>
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#DAD7CD] shadow-xs flex flex-col justify-between hover:border-[#A3B18A] transition-all">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] text-[#588157] flex items-center justify-center mb-4">
                <CreditCard className="w-5 h-5" />
              </div>
              <h3 className="font-editorial font-bold text-[#344E41] text-xl mb-3">Insurance & Cashless Desk</h3>
              <ul className="space-y-2 text-xs text-[#4A5A51] leading-relaxed">
                <li><strong className="text-[#344E41]">TPA Helpdesk:</strong> Ground Floor, Admission Counter</li>
                <li><strong className="text-[#344E41]">Accepted:</strong> Major Private & Public Health Insurers</li>
                <li><strong className="text-[#344E41]">Requirements:</strong> Aadhaar Card, Policy Card, Pre-auth Form</li>
                <li><strong className="text-[#344E41]">Discharge:</strong> Cashless approval within 2-4 hours</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onAskAi('How does cashless health insurance and TPA claim work at CityCare?')}
              className="mt-5 pt-3 border-t border-[#DAD7CD]/70 text-xs font-bold text-[#588157] hover:text-[#344E41] text-left flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI about insurance claims</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
