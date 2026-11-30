import React, { useState } from 'react'
import {
  Edit2,
  Trash2,
  Plus,
  Clock,
  Building2,
  CreditCard,
  Sparkles,
} from 'lucide-react'
import { FadeSlide } from './MotionBits'

export default function AdminPortalView({
  activeTab,
  doctors,
  patients,
  onSaveDoctor,
  onDeleteDoctor,
  onOpenNewPatient,
  onEditPatient,
  onDeletePatient,
  onOpenAi,
}) {
  const [doctorForm, setDoctorForm] = useState({ name: '', specialization: '', phone: '' })
  const [editingDoctorId, setEditingDoctorId] = useState(null)
  const [saving, setSaving] = useState(false)

  const handleDoctorSubmit = async (e) => {
    e.preventDefault()
    if (!doctorForm.name.trim()) return
    setSaving(true)
    try {
      await onSaveDoctor(editingDoctorId, {
        name: doctorForm.name.trim(),
        specialization: doctorForm.specialization.trim(),
        phone: doctorForm.phone.trim(),
      })
      setDoctorForm({ name: '', specialization: '', phone: '' })
      setEditingDoctorId(null)
    } finally {
      setSaving(false)
    }
  }

  const startEditDoctor = (doc) => {
    setEditingDoctorId(doc.id)
    setDoctorForm({
      name: doc.name || '',
      specialization: doc.specialization || '',
      phone: doc.phone || '',
    })
  }

  return (
    <FadeSlide className="space-y-6">
      {/* Header */}
      <div className="pt-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#588157] block mb-1.5">
          ADMIN PORTAL
        </span>
        <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#344E41] tracking-tight leading-tight">
          {activeTab === 'doctors'
            ? 'Clinical Staff & Doctors Directory'
            : activeTab === 'patients'
            ? 'Hospital Patient Records'
            : 'Hospital Guidelines & AI Handbook'}
        </h1>
        <p className="text-sm text-[#4A5A51] mt-1.5">
          Manage doctors, patient admissions, and hospital operational policies directly with MySQL.
        </p>
      </div>

      {/* TAB 1: DOCTORS DIRECTORY */}
      {activeTab === 'doctors' && (
        <div className="space-y-6">
          {/* Add/Edit Doctor Card */}
          <form
            onSubmit={handleDoctorSubmit}
            className="bg-white rounded-3xl p-6 border border-[#DAD7CD] shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-xl font-bold text-[#344E41]">
                {editingDoctorId ? 'Edit Doctor Details' : 'Register New Specialist'}
              </h2>
              {editingDoctorId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingDoctorId(null)
                    setDoctorForm({ name: '', specialization: '', phone: '' })
                  }}
                  className="text-xs font-semibold text-[#588157] hover:text-[#344E41]"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#344E41] mb-1">Doctor Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Alice Evans"
                  value={doctorForm.name}
                  onChange={(e) => setDoctorForm({ ...doctorForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:border-[#588157]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#344E41] mb-1">Specialization</label>
                <input
                  type="text"
                  placeholder="e.g. Orthopaedics, Cardiology"
                  value={doctorForm.specialization}
                  onChange={(e) => setDoctorForm({ ...doctorForm, specialization: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:border-[#588157]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#344E41] mb-1">Shift / OPD Phone</label>
                <input
                  type="text"
                  placeholder="e.g. 09:00 AM - 02:00 PM"
                  value={doctorForm.phone}
                  onChange={(e) => setDoctorForm({ ...doctorForm, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:border-[#588157]"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#588157] hover:bg-[#344E41] text-white text-xs font-bold shadow-sm transition-all disabled:opacity-60"
              >
                <Plus className="w-4 h-4" />
                <span>{saving ? 'Saving...' : editingDoctorId ? 'Update Doctor' : 'Add Doctor to DB'}</span>
              </button>
            </div>
          </form>

          {/* Doctors Table */}
          <div className="bg-white rounded-3xl border border-[#DAD7CD] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-[#DAD7CD] bg-[#F8F7F2]/70 text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7A70]">
                    <th className="px-6 py-4">ID</th>
                    <th className="px-5 py-4">DOCTOR NAME</th>
                    <th className="px-5 py-4">SPECIALIZATION</th>
                    <th className="px-5 py-4">SCHEDULE / CONTACT</th>
                    <th className="px-6 py-4 text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DAD7CD]/60 text-xs">
                  {doctors.map((doc) => (
                    <tr key={doc.id} className="hover:bg-[#F8F7F2] transition-colors">
                      <td className="px-6 py-4 font-bold text-[#6B7A70]">#{doc.id}</td>
                      <td className="px-5 py-4 font-bold text-[#344E41] text-sm">{doc.name}</td>
                      <td className="px-5 py-4">
                        <span className="px-2.5 py-1 rounded-full bg-[#A3B18A]/25 text-[#344E41] border border-[#A3B18A]/70 font-semibold text-[11px]">
                          {doc.specialization || 'General'}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[#4A5A51]">{doc.phone || '09:00 AM – 02:00 PM'}</td>
                      <td className="px-6 py-4 text-right space-x-1">
                        <button
                          type="button"
                          onClick={() => startEditDoctor(doc)}
                          className="p-2 rounded-lg text-[#6B7A70] hover:text-[#344E41] hover:bg-[#DAD7CD]/40"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteDoctor(doc.id)}
                          className="p-2 rounded-lg text-[#6B7A70] hover:text-rose-700 hover:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {doctors.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-10 text-center text-[#6B7A70]">
                        No doctors registered in MySQL yet. Use the form above to add one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PATIENTS REGISTRY */}
      {activeTab === 'patients' && (
        <div className="bg-white rounded-3xl border border-[#DAD7CD] shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-[#DAD7CD] bg-[#F8F7F2]/60 flex items-center justify-between">
            <span className="text-xs font-bold text-[#344E41] uppercase tracking-wider">
              All Registered Patients ({patients.length})
            </span>
            <button
              type="button"
              onClick={onOpenNewPatient}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#588157] hover:bg-[#344E41] text-white text-xs font-bold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Patient</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#DAD7CD] bg-[#F8F7F2]/40 text-[10px] font-bold uppercase tracking-[0.12em] text-[#6B7A70]">
                  <th className="px-6 py-4">ID</th>
                  <th className="px-5 py-4">NAME</th>
                  <th className="px-5 py-4">AGE</th>
                  <th className="px-5 py-4">DIAGNOSIS</th>
                  <th className="px-5 py-4">ATTENDING DOCTOR</th>
                  <th className="px-6 py-4 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DAD7CD]/60 text-xs">
                {patients.map((p) => (
                  <tr key={p.id} className="hover:bg-[#F8F7F2]">
                    <td className="px-6 py-4 font-bold text-[#6B7A70]">#{p.id}</td>
                    <td className="px-5 py-4 font-bold text-[#344E41]">{p.name}</td>
                    <td className="px-5 py-4 text-[#4A5A51]">{p.age ? `${p.age}y` : 'N/A'}</td>
                    <td className="px-5 py-4 text-[#4A5A51]">{p.disease || '—'}</td>
                    <td className="px-5 py-4 font-semibold text-[#588157]">
                      {p.doctor ? p.doctor.name : 'Unassigned'}
                    </td>
                    <td className="px-6 py-4 text-right space-x-1">
                      <button
                        type="button"
                        onClick={() => onEditPatient(p)}
                        className="p-2 rounded-lg text-[#6B7A70] hover:text-[#344E41] hover:bg-[#DAD7CD]/40"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeletePatient(p.id)}
                        className="p-2 rounded-lg text-[#6B7A70] hover:text-rose-700 hover:bg-rose-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
                {patients.length === 0 && (
                  <tr>
                    <td colSpan="6" className="px-6 py-10 text-center text-[#6B7A70]">
                      No patient records found in MySQL yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: HOSPITAL INFO & HANDBOOK */}
      {activeTab === 'hospital-info' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Clock,
              title: 'OPD Consultation Hours',
              lines: [
                'Morning: 09:00 AM – 01:00 PM (Mon–Sat)',
                'Evening: 04:00 PM – 08:00 PM (Mon–Sat)',
                'Emergency Desk: Open 24x7 (+91-731-400-1010)',
              ],
              query: 'What are the OPD timings and emergency contact details?',
            },
            {
              icon: Building2,
              title: 'Visiting & ICU Guidelines',
              lines: [
                'General Ward: 04:30 PM – 06:30 PM',
                'ICU / CCU: 11:00 AM – 12:00 PM & 05:00 PM – 06:00 PM',
                'Visitor Pass: 1 Attendant + 1 Visitor Pass',
              ],
              query: 'What are the patient visiting rules and ICU visiting hours?',
            },
            {
              icon: CreditCard,
              title: 'Insurance & Cashless TPA',
              lines: [
                'TPA Helpdesk: Ground Floor, Admin Block',
                'Documents: ID Proof, Policy Card, Pre-auth Form',
                'Billing Desk: Mon–Sat, 10:00 AM – 05:00 PM',
              ],
              query: 'How does cashless health insurance and TPA claim work?',
            },
          ].map((card, i) => {
            const Icon = card.icon
            return (
              <div key={i} className="bg-white rounded-3xl p-6 border border-[#DAD7CD] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#F8F7F2] text-[#588157] border border-[#DAD7CD] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-editorial text-xl font-bold text-[#344E41] mb-3">{card.title}</h3>
                  <ul className="space-y-2 text-xs text-[#4A5A51]">
                    {card.lines.map((line, lIdx) => (
                      <li key={lIdx}>{line}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenAi(card.query)}
                  className="mt-5 pt-3 border-t border-[#DAD7CD]/70 text-xs font-bold text-[#588157] hover:text-[#344E41] flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask AI About Policy</span>
                </button>
              </div>
            )
          })}
        </div>
      )}
    </FadeSlide>
  )
}
