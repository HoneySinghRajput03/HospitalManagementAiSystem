import React, { useState, useMemo } from 'react'
import { Stethoscope, Users, Clock, CheckCircle2 } from 'lucide-react'
import { FadeSlide } from './MotionBits'
import { AiChatPanel } from './AIAssistantDrawer'

export default function DoctorPortalView({ activeTab, doctors, patients }) {
  const [selectedDoctorId, setSelectedDoctorId] = useState(null)

  const activeDoctor = useMemo(() => {
    if (doctors.length === 0) return null
    return doctors.find((d) => d.id === selectedDoctorId) || doctors[0]
  }, [doctors, selectedDoctorId])

  const assignedPatients = useMemo(() => {
    if (!activeDoctor) return []
    return patients.filter((p) => p.doctor?.id === activeDoctor.id)
  }, [patients, activeDoctor])

  return (
    <FadeSlide className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#588157] block mb-1.5">
            DOCTOR PORTAL
          </span>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#344E41] tracking-tight leading-tight">
            {activeDoctor ? `${activeDoctor.name}'s Desk` : 'Clinical Doctor Workspace'}
          </h1>
          <p className="text-sm text-[#4A5A51] mt-1.5">
            View assigned patient queue, schedule details, and consult the AI clinical assistant.
          </p>
        </div>

        {doctors.length > 0 && (
          <div className="flex items-center bg-white border border-[#DAD7CD] rounded-full px-3.5 py-2 shadow-xs self-start sm:self-auto">
            <Stethoscope className="w-3.5 h-3.5 text-[#588157] mr-2" />
            <select
              value={activeDoctor?.id || ''}
              onChange={(e) => setSelectedDoctorId(Number(e.target.value))}
              aria-label="Switch Active Doctor"
              className="bg-transparent text-xs font-semibold text-[#344E41] focus:outline-none cursor-pointer"
            >
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.specialization || 'Specialist'})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* TAB 1: SCHEDULE & PATIENT QUEUE */}
      {activeTab === 'queue' && (
        <div className="space-y-5">
          {activeDoctor && (
            <div className="bg-white rounded-3xl p-6 border border-[#DAD7CD] shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#344E41] text-white flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7A70] block">SPECIALTY</span>
                  <span className="text-sm font-bold text-[#344E41]">{activeDoctor.specialization || 'Consultant'}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#F8F7F2] text-[#588157] border border-[#DAD7CD] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7A70] block">OPD SCHEDULE</span>
                  <span className="text-sm font-bold text-[#344E41]">{activeDoctor.phone || '09:00 AM – 02:00 PM'}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#A3B18A]/25 text-[#344E41] border border-[#A3B18A]/70 flex items-center justify-center">
                  <Users className="w-5 h-5 text-[#588157]" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7A70] block">ASSIGNED PATIENTS</span>
                  <span className="text-sm font-bold text-[#344E41]">{assignedPatients.length} Active</span>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-3xl p-6 border border-[#DAD7CD] shadow-sm">
            <h2 className="font-editorial text-xl font-bold text-[#344E41] mb-4">Assigned Patient Queue</h2>
            {assignedPatients.length === 0 ? (
              <p className="text-sm text-[#6B7A70] py-8 text-center">
                No patients currently assigned to {activeDoctor?.name || 'this doctor'}.
              </p>
            ) : (
              <div className="space-y-3">
                {assignedPatients.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-bold text-[#344E41] text-sm">
                        {p.name} <span className="text-xs font-normal text-[#6B7A70]">({p.age ? `${p.age} yrs` : 'Age N/A'})</span>
                      </p>
                      <p className="text-xs text-[#4A5A51]">
                        Diagnosis / Notes: <strong className="text-[#344E41]">{p.disease || 'General checkup'}</strong> • Contact: {p.phone || 'N/A'}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#A3B18A]/30 text-[#344E41] border border-[#A3B18A]/70 text-[11px] font-bold self-start sm:self-center">
                      <CheckCircle2 className="w-3 h-3 text-[#588157]" />
                      Queued
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: AI CLINICAL ASSISTANT */}
      {activeTab === 'ai-assistant' && <AiChatPanel embedded />}
    </FadeSlide>
  )
}
