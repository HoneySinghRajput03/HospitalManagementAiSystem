import React, { useState, useMemo } from 'react'
import {
  Search,
  UserPlus,
  Calendar,
  Edit2,
  Trash2,
  Stethoscope,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import { FadeSlide } from './MotionBits'

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'PT'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function RegistrationDeskView({
  activeTab,
  patients,
  doctors,
  appointmentDates,
  onOpenNewPatient,
  onEditPatient,
  onDeletePatient,
  onOpenBookModal,
}) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPatients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return patients
    return patients.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.phone?.toLowerCase().includes(q) ||
        p.disease?.toLowerCase().includes(q) ||
        String(p.id).includes(q)
    )
  }, [patients, searchQuery])

  const bookedPatients = useMemo(
    () => patients.filter((p) => p.doctor && p.doctor.id),
    [patients]
  )

  return (
    <FadeSlide className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#588157] block mb-1.5">
            REGISTRATION DESK
          </span>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#344E41] tracking-tight leading-tight">
            {activeTab === 'walk-ins'
              ? 'Patient Registry & Walk-Ins'
              : activeTab === 'appointments'
              ? "Today's Appointments"
              : 'Doctor Availability Board'}
          </h1>
          <p className="text-sm text-[#4A5A51] mt-1.5">
            {activeTab === 'walk-ins'
              ? 'Search patient records, register walk-in arrivals, and book consultations.'
              : activeTab === 'appointments'
              ? 'Review scheduled consultations and assigned specialists across the desk.'
              : 'Monitor live doctor schedules and current assigned patient load.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenNewPatient}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#588157] hover:bg-[#344E41] text-white text-xs font-bold shadow-md shadow-[#344E41]/15 transition-all self-start sm:self-auto"
        >
          <UserPlus className="w-4 h-4" />
          <span>Register Walk-In Patient</span>
        </button>
      </div>

      {/* TAB 1: PATIENTS & WALK-INS */}
      {activeTab === 'walk-ins' && (
        <div className="space-y-5">
          {/* Search Bar Card */}
          <div className="bg-white rounded-3xl p-4 sm:px-6 sm:py-5 border border-[#DAD7CD] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#6B7A70] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search patient by name (e.g. Sakshi, Ramesh)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-full text-xs text-[#22332B] placeholder-[#6B7A70] focus:outline-none focus:ring-2 focus:ring-[#A3B18A]/40 focus:border-[#588157]"
              />
            </div>

            <span className="text-xs font-medium text-[#6B7A70]">
              Showing {filteredPatients.length} registered {filteredPatients.length === 1 ? 'patient' : 'patients'}
            </span>
          </div>

          {/* Registry Table Card */}
          <div className="bg-white rounded-3xl border border-[#DAD7CD] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#DAD7CD] bg-[#F8F7F2]/70 text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7A70]">
                    <th className="px-6 py-4">PATIENT</th>
                    <th className="px-5 py-4">PHONE</th>
                    <th className="px-5 py-4">AGE</th>
                    <th className="px-5 py-4">MEDICAL NOTES</th>
                    <th className="px-5 py-4">ASSIGNED DOCTOR</th>
                    <th className="px-6 py-4 text-right">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DAD7CD]/60 text-xs">
                  {filteredPatients.map((p) => (
                    <tr key={p.id} className="hover:bg-[#F8F7F2] transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#344E41] text-white font-bold text-xs flex items-center justify-center shrink-0">
                            {getInitials(p.name)}
                          </div>
                          <div>
                            <p className="font-bold text-[#344E41] text-sm">{p.name}</p>
                            <p className="text-[11px] text-[#6B7A70]">ID #{p.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#22332B]">
                        {p.phone || 'Not provided'}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#4A5A51]">
                        {p.age ? `${p.age}y` : 'N/A'}
                      </td>
                      <td className="px-5 py-4 text-[#4A5A51]">
                        {p.disease || 'No pre-existing conditions recorded'}
                      </td>
                      <td className="px-5 py-4">
                        {p.doctor ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#A3B18A]/25 text-[#344E41] border border-[#A3B18A]/70 font-semibold text-[11px]">
                            <Stethoscope className="w-3 h-3 text-[#588157]" />
                            {p.doctor.name}
                          </span>
                        ) : (
                          <span className="text-[#6B7A70] italic">Unassigned</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenBookModal(p)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#588157] text-[#344E41] hover:text-white border border-[#DAD7CD] hover:border-[#588157] text-xs font-semibold shadow-xs transition-all"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Book Appointment</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onEditPatient(p)}
                            className="p-1.5 rounded-lg text-[#6B7A70] hover:text-[#344E41] hover:bg-[#DAD7CD]/40 transition-colors"
                            title="Edit Patient"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeletePatient(p.id)}
                            className="p-1.5 rounded-lg text-[#6B7A70] hover:text-rose-700 hover:bg-rose-50 transition-colors"
                            title="Delete Patient"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredPatients.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-6 py-12 text-center text-[#6B7A70]">
                        No matching patient records found. Click <strong className="text-[#344E41]">Register Walk-In Patient</strong> to add one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TODAY'S APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <div className="bg-white rounded-3xl p-6 border border-[#DAD7CD] shadow-sm space-y-4">
          {bookedPatients.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#6B7A70]">
              No patients have booked doctor appointments yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookedPatients.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#344E41] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {getInitials(p.name)}
                    </div>
                    <div>
                      <p className="font-bold text-[#344E41] text-sm">{p.name}</p>
                      <p className="text-xs text-[#4A5A51]">
                        With <strong className="text-[#588157]">{p.doctor.name}</strong> ({p.doctor.specialization || 'Specialist'})
                      </p>
                      <p className="text-[11px] text-[#6B7A70] mt-0.5">
                        Date: {appointmentDates[p.id] || new Date().toISOString().split('T')[0]} • {p.disease || 'Consultation'}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#A3B18A]/30 text-[#344E41] border border-[#A3B18A]/70 text-[11px] font-bold shrink-0">
                    <CheckCircle2 className="w-3 h-3 text-[#588157]" />
                    Booked
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: DOCTOR AVAILABILITY BOARD */}
      {activeTab === 'board' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {doctors.map((doc) => {
            const count = patients.filter((p) => p.doctor?.id === doc.id).length
            return (
              <div key={doc.id} className="bg-white rounded-3xl p-5 border border-[#DAD7CD] shadow-sm space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-editorial text-lg font-bold text-[#344E41]">{doc.name}</h3>
                    <p className="text-xs text-[#588157] font-semibold">{doc.specialization || 'Consultant'}</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#A3B18A]/25 text-[#344E41] border border-[#A3B18A]/70 text-[11px] font-bold">
                    On Duty
                  </span>
                </div>
                <div className="text-xs text-[#4A5A51] flex items-center gap-2 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl px-3 py-2">
                  <Clock className="w-3.5 h-3.5 text-[#588157]" />
                  <span>{doc.phone || '09:00 AM – 02:00 PM'}</span>
                </div>
                <div className="text-xs font-bold text-[#344E41] pt-1">
                  Active Queue: <span className="text-[#588157]">{count} patients</span>
                </div>
              </div>
            )
          })}
          {doctors.length === 0 && (
            <div className="col-span-full bg-white rounded-3xl p-10 text-center text-sm text-[#6B7A70] border border-[#DAD7CD]">
              No doctors registered yet. Add doctors in the Admin tab.
            </div>
          )}
        </div>
      )}
    </FadeSlide>
  )
}
