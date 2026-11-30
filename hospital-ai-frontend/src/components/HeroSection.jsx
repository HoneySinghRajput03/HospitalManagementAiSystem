import React from 'react'
import { Bot, ArrowRight, Sparkles, HeartPulse, PhoneCall, Clock, Hospital } from 'lucide-react'

export default function HeroSection({ onOpenAi, onOpenDoctors }) {
  return (
    <section id="overview" className="relative py-16 sm:py-20 border-t border-[#DAD7CD]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column: Heading and CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DAD7CD] text-[#344E41] text-xs font-semibold tracking-wide shadow-xs max-w-full">
              <Sparkles className="w-3.5 h-3.5 text-[#588157] shrink-0" />
              <span className="truncate">24/7 Intelligent Clinical & Patient Care</span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-5xl font-bold text-[#344E41] tracking-tight leading-[1.15]">
              Compassionate Care, <br />
              <span className="text-[#588157]">
                Powered by Hospital AI
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#4A5A51] leading-relaxed max-w-2xl">
              Welcome to <span className="font-semibold text-[#344E41]">CityCare Multispeciality Hospital</span>. We combine board-certified surgeons and specialists with an intelligent, real-time AI assistant connected directly to our hospital database.
            </p>

            {/* Quick interactive AI launcher */}
            <div className="pt-1">
              <div
                onClick={() => onOpenAi('')}
                className="group cursor-pointer p-2 sm:p-2.5 bg-white border border-[#DAD7CD] rounded-2xl shadow-sm hover:shadow-md hover:border-[#588157] transition-all flex items-center justify-between gap-2 max-w-xl"
              >
                <div className="flex items-center gap-2.5 pl-2 text-[#6B7A70] text-xs sm:text-sm min-w-0">
                  <Bot className="w-4 h-4 text-[#588157] group-hover:scale-110 transition-transform shrink-0" />
                  <span className="text-[#4A5A51] truncate">
                    <span className="font-semibold text-[#344E41]">For any hospital assistance,</span> ask our 24/7 AI...
                  </span>
                </div>
                <button
                  type="button"
                  className="px-3.5 py-2 bg-[#588157] hover:bg-[#344E41] text-white text-xs sm:text-sm font-semibold rounded-xl flex items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Ask AI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[11px] sm:text-xs text-[#6B7A70] mt-2 pl-2 font-medium">
                Instant doctor availability, department timings & appointment guidance.
              </p>
            </div>

            {/* Value Highlights */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-5 border-t border-[#DAD7CD] max-w-lg">
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#344E41]">12+</p>
                <p className="text-[11px] sm:text-xs font-medium text-[#6B7A70] mt-0.5">Specialities</p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#588157]">24/7</p>
                <p className="text-[11px] sm:text-xs font-medium text-[#6B7A70] mt-0.5">Emergency Care</p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#344E41]">100%</p>
                <p className="text-[11px] sm:text-xs font-medium text-[#6B7A70] mt-0.5">Live AI Verified</p>
              </div>
            </div>
          </div>

          {/* Right Column: Hospital Services & Emergency Hub */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="bg-white rounded-3xl p-5 sm:p-7 shadow-sm border border-[#DAD7CD] relative overflow-hidden">
                <div className="flex items-center justify-between pb-4 border-b border-[#DAD7CD]/70">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#344E41] text-white flex items-center justify-center shadow-xs shrink-0">
                      <Hospital className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#344E41]">CityCare Patient Hub</h4>
                      <p className="text-[11px] text-[#588157] font-semibold">Emergency & Clinical Services</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#344E41] bg-[#A3B18A]/25 px-2.5 py-1 rounded-full border border-[#A3B18A]/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#588157] animate-pulse" />
                    24/7 Active
                  </span>
                </div>

                <div className="py-4 space-y-3.5">
                  <div className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#344E41] text-white flex items-center justify-center shrink-0">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#344E41]">24x7 Emergency & Trauma Hotline</p>
                      <p className="text-[11px] text-[#588157] font-semibold mt-0.5">+91 731-400-1010 • Instant Ambulance</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#588157] text-white flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#344E41]">Daily OPD Consultation Hours</p>
                      <p className="text-[11px] text-[#4A5A51] font-medium mt-0.5">09:00 AM – 01:00 PM & 04:00 PM – 08:00 PM</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#344E41] text-[#A3B18A] flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#344E41]">24/7 AI Patient Assistant</p>
                      <p className="text-[11px] text-[#4A5A51] font-medium mt-0.5">Instant doctor schedules, ICU rules & services</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenAi('Find all doctors in the hospital')}
                    className="flex-1 py-2.5 px-4 bg-[#588157] hover:bg-[#344E41] text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 group"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>Ask AI Assistant</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenDoctors}
                    className="py-2.5 px-3.5 bg-[#F8F7F2] hover:bg-[#DAD7CD]/50 text-[#344E41] border border-[#DAD7CD] font-bold text-xs rounded-xl transition-all"
                  >
                    View Doctors
                  </button>
                </div>
              </div>

              <div className="hidden sm:flex absolute -bottom-3.5 left-4 bg-white px-3.5 py-2 rounded-xl shadow-sm border border-[#DAD7CD] items-center gap-2">
                <HeartPulse className="w-4 h-4 text-[#588157] shrink-0" />
                <span className="text-xs font-bold text-[#344E41]">NABH Accredited Healthcare</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
