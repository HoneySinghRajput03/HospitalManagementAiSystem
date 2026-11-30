import React, { useState, useEffect } from 'react'
import { X, Calendar, UserPlus, Stethoscope } from 'lucide-react'

export function PatientModal({ isOpen, onClose, onSubmit, doctors = [], initialData = null, title = 'Register New Patient' }) {
  const [form, setForm] = useState({ name: '', age: '', disease: '', phone: '', doctorId: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setForm({
        name: initialData?.name || '',
        age: initialData?.age ?? '',
        disease: initialData?.disease || '',
        phone: initialData?.phone || '',
        doctorId: initialData?.doctor?.id ? String(initialData.doctor.id) : '',
      })
    }
  }, [isOpen, initialData])

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    setSaving(true)
    try {
      await onSubmit({
        name: form.name.trim(),
        age: form.age ? parseInt(form.age, 10) : null,
        disease: form.disease.trim(),
        phone: form.phone.trim(),
        doctor: form.doctorId ? { id: parseInt(form.doctorId, 10) } : null,
      })
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#1D2C25]/45 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-[#DAD7CD] overflow-hidden">
        <div className="px-6 py-4 bg-[#344E41] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <UserPlus className="w-5 h-5 text-[#A3B18A]" />
            <h3 className="font-editorial text-lg font-bold">{title}</h3>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/15 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#344E41] mb-1">Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Sakshi Sharma"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:ring-2 focus:ring-[#A3B18A]/40 focus:border-[#588157]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#344E41] mb-1">Phone Number</label>
              <input
                type="text"
                placeholder="e.g. 9876543210"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:ring-2 focus:ring-[#A3B18A]/40 focus:border-[#588157]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#344E41] mb-1">Age (Years)</label>
              <input
                type="number"
                min="0"
                max="130"
                placeholder="e.g. 26"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:ring-2 focus:ring-[#A3B18A]/40 focus:border-[#588157]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#344E41] mb-1">Medical Notes / Diagnosis</label>
              <input
                type="text"
                placeholder="e.g. Viral fever, blood pressure checkup"
                value={form.disease}
                onChange={(e) => setForm({ ...form, disease: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:ring-2 focus:ring-[#A3B18A]/40 focus:border-[#588157]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#344E41] mb-1">Assign Doctor (Optional)</label>
              <select
                value={form.doctorId}
                onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:ring-2 focus:ring-[#A3B18A]/40 focus:border-[#588157]"
              >
                <option value="">-- Unassigned --</option>
                {doctors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.specialization || 'Specialist'})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-[#344E41] bg-[#F8F7F2] border border-[#DAD7CD] hover:bg-[#DAD7CD]/50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#588157] hover:bg-[#344E41] transition-colors shadow-sm disabled:opacity-60"
            >
              {saving ? 'Saving...' : initialData ? 'Save Changes' : 'Save Patient'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export function BookAppointmentModal({ isOpen, onClose, patient, doctors = [], defaultDoctorId = '', defaultDate, onConfirm }) {
  const [doctorId, setDoctorId] = useState('')
  const [date, setDate] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setDoctorId(defaultDoctorId ? String(defaultDoctorId) : (patient?.doctor?.id ? String(patient.doctor.id) : ''))
      setDate(defaultDate || new Date().toISOString().split('T')[0])
    }
  }, [isOpen, patient, defaultDoctorId, defaultDate])

  if (!isOpen || !patient) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!doctorId) return
    setSaving(true)
    try {
      await onConfirm(patient, parseInt(doctorId, 10), date)
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#1D2C25]/45 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-[#DAD7CD] overflow-hidden">
        <div className="px-6 py-4 bg-[#344E41] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-[#A3B18A]" />
            <h3 className="font-editorial text-lg font-bold">Book Consultation Slot</h3>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/15 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="p-3.5 rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] text-xs">
            <span className="text-[#6B7A70] block">Patient</span>
            <span className="font-bold text-[#344E41] text-sm">{patient.name} (#{patient.id})</span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#344E41] mb-1">Select Doctor *</label>
            <select
              required
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:ring-2 focus:ring-[#A3B18A]/40 focus:border-[#588157]"
            >
              <option value="">-- Choose Specialist --</option>
              {doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} — {d.specialization || 'General'}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#344E41] mb-1">Consultation Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F8F7F2] border border-[#DAD7CD] rounded-xl text-xs sm:text-sm text-[#22332B] focus:outline-none focus:ring-2 focus:ring-[#A3B18A]/40 focus:border-[#588157]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-[#344E41] bg-[#F8F7F2] border border-[#DAD7CD] hover:bg-[#DAD7CD]/50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || !doctorId}
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#588157] hover:bg-[#344E41] shadow-sm disabled:opacity-60 flex items-center gap-1.5"
            >
              <Stethoscope className="w-3.5 h-3.5" />
              <span>{saving ? 'Booking...' : 'Confirm Slot'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
