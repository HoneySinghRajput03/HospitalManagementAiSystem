import React, { useState, useMemo } from 'react'
import {
  Calendar,
  Clock,
  Filter,
  PlusCircle,
  Stethoscope,
  User,
  CheckCircle2,
  Bot,
  Trash2,
  Phone,
  Sparkles,
} from 'lucide-react'
import { AiChatPanel } from './AIAssistantDrawer'

const DAILY_CAPACITY = 10

export default function PatientPortalView({
  activeTab,
  doctors,
  patients,
  selectedPatient,
  onSelectPatientId,
  consultationDate,
  onChangeDate,
  appointmentDates,
  onBookSlot,
  onCancelSlot,
  onUpdateProfile,
  onOpenNewPatientModal,
  onOpenAi,
  loading,
}) {
  const [specialtyFilter, setSpecialtyFilter] = useState('ALL')
  const [profileForm, setProfileForm] = useState(null)
  const [savingProfile, setSavingProfile] = useState(false)

  const specialties = useMemo(() => {
    const unique = new Set(doctors.map((d) => d.specialization).filter(Boolean))
    return ['ALL', ...Array.from(unique)]
  }, [doctors])

  const filteredDoctors = useMemo(() => {
    if (specialtyFilter === 'ALL') return doctors
    return doctors.filter((d) => d.specialization === specialtyFilter)
  }, [doctors, specialtyFilter])

  const patientCountsByDoctor = useMemo(() => {
    const counts = {}
    patients.forEach((p) => {
      if (p.doctor?.id) {
        counts[p.doctor.id] = (counts[p.doctor.id] || 0) + 1
      }
    })
    return counts
  }, [patients])

  const currentProfile = profileForm && profileForm.id === selectedPatient?.id
    ? profileForm
    : selectedPatient
    ? {
        id: selectedPatient.id,
        name: selectedPatient.name || '',
        age: selectedPatient.age ?? '',
        disease: selectedPatient.disease || '',
        phone: selectedPatient.phone || '',
      }
    : null

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    if (!selectedPatient || !currentProfile?.name?.trim()) return
    setSavingProfile(true)
    try {
      await onUpdateProfile(selectedPatient.id, {
        name: currentProfile.name.trim(),
        age: currentProfile.age ? parseInt(currentProfile.age, 10) : null,
        disease: currentProfile.disease.trim(),
        phone: currentProfile.phone.trim(),
        doctor: selectedPatient.doctor ? { id: selectedPatient.doctor.id } : null,
      })
      setProfileForm(null)
    } finally {
      setSavingProfile(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Greeting & Patient Selector Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pt-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#588157] block mb-1.5">
            PATIENT PORTAL
          </span>
          <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#344E41] tracking-tight leading-tight">
            {selectedPatient ? `Hi, ${selectedPatient.name}! Welcome Back` : 'Welcome to CityCare Portal'}
          </h1>
          <p className="text-sm text-[#4A5A51] mt-1.5">
            Browse available doctors, check daily capacity, and secure your consultation.
          </p>
        </div>

        {/* Patient Selector + New Patient */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex items-center bg-white border border-[#DAD7CD] rounded-full px-3.5 py-2 shadow-xs">
            <User className="w-3.5 h-3.5 text-[#588157] mr-2 shrink-0" />
            <select
              value={selectedPatient?.id || ''}
              onChange={(e) => {
                setProfileForm(null)
                onSelectPatientId(Number(e.target.value))
              }}
              aria-label="Select Active Patient"
              className="bg-transparent text-xs font-semibold text-[#344E41] pr-2 focus:outline-none cursor-pointer"
            >
              {patients.length === 0 && <option value="">No patients registered</option>}
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (#{p.id})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onOpenNewPatientModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#F8F7F2] text-[#344E41] border border-[#DAD7CD] hover:border-[#588157] shadow-xs text-xs font-bold transition-all"
          >
            <PlusCircle className="w-3.5 h-3.5 text-[#588157]" />
            <span>New Patient</span>
          </button>
        </div>
      </div>

      {/* TAB 1: FIND DOCTORS */}
      {activeTab === 'find-doctors' && (
        <div className="space-y-6">
          {/* Consultation Date & Specialty Filter Card */}
          <div className="bg-white rounded-3xl p-4 sm:px-7 sm:py-5 border border-[#DAD7CD] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#F8F7F2] text-[#588157] flex items-center justify-center border border-[#DAD7CD] shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7A70] block mb-1">
                  CONSULTATION DATE
                </span>
                <input
                  type="date"
                  value={consultationDate}
                  onChange={(e) => onChangeDate(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-[#F8F7F2] border border-[#DAD7CD] text-xs font-bold text-[#344E41] focus:outline-none focus:border-[#588157]"
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Filter className="w-4 h-4 text-[#A3B18A] shrink-0" />
              <span className="text-xs font-medium text-[#4A5A51]">Specialty:</span>
              <select
                value={specialtyFilter}
                onChange={(e) => setSpecialtyFilter(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-[#F8F7F2] border border-[#DAD7CD] text-xs font-bold text-[#344E41] focus:outline-none focus:border-[#588157]"
              >
                {specialties.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec === 'ALL' ? 'All Specialties' : spec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Doctor Cards Grid */}
          {loading ? (
            <div className="bg-white rounded-3xl p-12 text-center text-sm text-[#4A5A51] border border-[#DAD7CD] shadow-sm">
              Loading doctors from database...
            </div>
          ) : filteredDoctors.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center space-y-3 border border-[#DAD7CD] shadow-sm">
              <p className="font-editorial text-xl text-[#344E41]">No doctors available yet</p>
              <p className="text-xs text-[#6B7A70]">
                Add specialists from the Admin portal to display them here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDoctors.map((doc) => {
                const assignedCount = patientCountsByDoctor[doc.id] || 0
                const isBookedByActive = selectedPatient?.doctor?.id === doc.id

                return (
                  <div
                    key={doc.id}
                    className="bg-white rounded-3xl p-6 border border-[#DAD7CD] shadow-sm hover:shadow-md hover:border-[#A3B18A] transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-12 rounded-2xl bg-[#344E41] text-white flex items-center justify-center shadow-sm shrink-0">
                            <Stethoscope className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-editorial text-xl font-bold text-[#344E41] leading-snug">
                              {doc.name}
                            </h3>
                            <p className="text-xs font-medium text-[#588157] mt-0.5">
                              {doc.specialization || 'Consultant Specialist'}
                            </p>
                          </div>
                        </div>

                        <span className="px-2.5 py-1 rounded-full bg-[#A3B18A]/25 text-[#344E41] border border-[#A3B18A]/70 text-[11px] font-bold shrink-0">
                          Available
                        </span>
                      </div>

                      {/* Tinted Info Block */}
                      <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-4 space-y-2 text-xs text-[#4A5A51]">
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#588157] shrink-0" />
                          <span>
                            <strong className="text-[#344E41]">Schedule / Contact:</strong>{' '}
                            {doc.phone || '09:00 AM – 02:00 PM'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-[#588157] shrink-0" />
                          <span>
                            <strong className="text-[#344E41]">Department:</strong>{' '}
                            {doc.specialization || 'General Medicine'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-[#588157] shrink-0" />
                          <span>
                            <strong className="text-[#344E41]">OPD Days:</strong> Monday – Saturday
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Footer: Capacity + Action */}
                    <div className="mt-5 pt-4 border-t border-[#DAD7CD]/70 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7A70] block">
                          DAILY CAPACITY
                        </span>
                        <span className="text-xs font-bold text-[#344E41]">
                          {assignedCount} / {DAILY_CAPACITY} Assigned
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenAi(`Tell me about ${doc.name} (${doc.specialization || 'specialist'})`)}
                          className="p-2.5 rounded-xl bg-[#F8F7F2] hover:bg-[#DAD7CD]/50 text-[#344E41] border border-[#DAD7CD] transition-colors"
                          title="Ask AI about doctor"
                        >
                          <Bot className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookSlot(doc)}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs ${
                            isBookedByActive
                              ? 'bg-[#344E41] hover:bg-[#2A3F35] text-white'
                              : 'bg-[#588157] hover:bg-[#344E41] text-white'
                          }`}
                        >
                          {isBookedByActive ? 'Booked ✓' : 'Book Slot'}
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MY APPOINTMENTS */}
      {activeTab === 'my-appointments' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DAD7CD] shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-[#DAD7CD]/70 pb-4">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#344E41]">My Scheduled Consultations</h2>
              <p className="text-xs text-[#6B7A70] mt-1">
                Active consultation assignments synced with hospital MySQL database.
              </p>
            </div>
          </div>

          {!selectedPatient ? (
            <div className="py-10 text-center text-sm text-[#6B7A70]">
              Create or select a patient profile to view appointments.
            </div>
          ) : !selectedPatient.doctor ? (
            <div className="py-10 text-center space-y-3">
              <p className="text-sm font-medium text-[#4A5A51]">
                No doctor consultation booked yet for <strong className="text-[#344E41]">{selectedPatient.name}</strong>.
              </p>
              <button
                type="button"
                onClick={() => onOpenAi(`Which doctor should ${selectedPatient.name} consult for ${selectedPatient.disease || 'general checkup'}?`)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F8F7F2] text-[#344E41] border border-[#DAD7CD] text-xs font-bold hover:border-[#588157]"
              >
                <Bot className="w-4 h-4 text-[#588157]" />
                <span>Ask AI for Doctor Recommendation</span>
              </button>
            </div>
          ) : (
            <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#344E41] text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#A3B18A]/30 text-[#344E41] text-[10px] font-bold uppercase tracking-wider mb-1">
                    Confirmed Consultation
                  </span>
                  <h3 className="font-editorial text-xl font-bold text-[#344E41]">
                    {selectedPatient.doctor.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#588157]">
                    {selectedPatient.doctor.specialization || 'Consultant Specialist'}
                  </p>
                  <div className="flex flex-wrap gap-4 mt-2 text-xs text-[#4A5A51]">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#588157]" />
                      Date: {appointmentDates[selectedPatient.id] || consultationDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#588157]" />
                      {selectedPatient.doctor.phone || '09:00 AM – 02:00 PM'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onCancelSlot(selectedPatient)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold transition-colors self-start sm:self-center"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Cancel Slot</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: AI ASSISTANT */}
      {activeTab === 'ai-assistant' && <AiChatPanel embedded />}

      {/* TAB 4: MY PROFILE */}
      {activeTab === 'my-profile' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#DAD7CD] shadow-sm max-w-2xl">
          <h2 className="font-editorial text-2xl font-bold text-[#344E41] mb-1">Patient Profile</h2>
          <p className="text-xs text-[#6B7A70] mb-6">
            Update your personal and medical details stored in the hospital system.
          </p>

          {!currentProfile ? (
            <p className="text-sm text-[#6B7A70]">Please register a new patient first.</p>
          ) : (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#344E41] mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={currentProfile.name}
                    onChange={(e) => setProfileForm({ ...currentProfile, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:border-[#588157]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#344E41] mb-1">Phone</label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-[#6B7A70] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={currentProfile.phone}
                      onChange={(e) => setProfileForm({ ...currentProfile, phone: e.target.value })}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:border-[#588157]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#344E41] mb-1">Age</label>
                  <input
                    type="number"
                    value={currentProfile.age}
                    onChange={(e) => setProfileForm({ ...currentProfile, age: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:border-[#588157]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#344E41] mb-1">Diagnosis / Medical Notes</label>
                  <input
                    type="text"
                    value={currentProfile.disease}
                    onChange={(e) => setProfileForm({ ...currentProfile, disease: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:border-[#588157]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="px-6 py-2.5 rounded-xl bg-[#588157] hover:bg-[#344E41] text-white text-xs font-bold shadow-sm transition-colors disabled:opacity-60"
                >
                  {savingProfile ? 'Updating...' : 'Save Profile Changes'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  )
}
