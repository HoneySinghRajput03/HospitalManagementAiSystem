import React, { useState, useEffect } from 'react'
import { api } from '../services/api'
import { 
  X, 
  UserPlus, 
  Trash2, 
  Edit2, 
  Stethoscope, 
  Users, 
  RefreshCw, 
  Check, 
  AlertCircle 
} from 'lucide-react'

export default function AdminPortalModal({ isOpen, onClose, onRefreshData }) {
  const [activeTab, setActiveTab] = useState('doctors') // 'doctors' | 'patients'
  
  // Doctors state
  const [doctors, setDoctors] = useState([])
  const [loadingDoctors, setLoadingDoctors] = useState(false)
  const [doctorForm, setDoctorForm] = useState({ name: '', specialization: '', phone: '' })
  const [editingDoctorId, setEditingDoctorId] = useState(null)
  
  // Patients state
  const [patients, setPatients] = useState([])
  const [loadingPatients, setLoadingPatients] = useState(false)
  const [patientForm, setPatientForm] = useState({ name: '', age: '', disease: '', phone: '', doctorId: '' })
  const [editingPatientId, setEditingPatientId] = useState(null)

  const [notification, setNotification] = useState(null)

  const showNotification = (msg, isError = false) => {
    setNotification({ msg, isError })
    setTimeout(() => setNotification(null), 3500)
  }

  const loadDoctors = async () => {
    setLoadingDoctors(true)
    try {
      const data = await api.getDoctors()
      setDoctors(data || [])
    } catch (err) {
      console.error(err)
      showNotification('Failed to load doctors from backend', true)
    } finally {
      setLoadingDoctors(false)
    }
  }

  const loadPatients = async () => {
    setLoadingPatients(true)
    try {
      const data = await api.getPatients()
      setPatients(data || [])
    } catch (err) {
      console.error(err)
      showNotification('Failed to load patients from backend', true)
    } finally {
      setLoadingPatients(false)
    }
  }

  useEffect(() => {
    if (isOpen) {
      loadDoctors()
      loadPatients()
    }
  }, [isOpen])

  // Doctor Handlers
  const handleSaveDoctor = async (e) => {
    e.preventDefault()
    if (!doctorForm.name.trim()) return

    try {
      if (editingDoctorId) {
        await api.updateDoctor(editingDoctorId, doctorForm)
        showNotification('Doctor updated successfully!')
      } else {
        await api.createDoctor(doctorForm)
        showNotification('New doctor registered!')
      }
      setDoctorForm({ name: '', specialization: '', phone: '' })
      setEditingDoctorId(null)
      loadDoctors()
      if (onRefreshData) onRefreshData()
    } catch (err) {
      console.error(err)
      showNotification('Error saving doctor. Check backend status.', true)
    }
  }

  const handleDeleteDoctor = async (id) => {
    if (!window.confirm('Are you sure you want to delete this doctor?')) return
    try {
      await api.deleteDoctor(id)
      showNotification('Doctor deleted successfully')
      loadDoctors()
      if (onRefreshData) onRefreshData()
    } catch (err) {
      console.error(err)
      showNotification('Error deleting doctor.', true)
    }
  }

  const handleEditDoctorClick = (doc) => {
    setEditingDoctorId(doc.id)
    setDoctorForm({
      name: doc.name || '',
      specialization: doc.specialization || '',
      phone: doc.phone || ''
    })
  }

  // Patient Handlers
  const handleSavePatient = async (e) => {
    e.preventDefault()
    if (!patientForm.name.trim()) return

    const payload = {
      name: patientForm.name,
      age: patientForm.age ? parseInt(patientForm.age) : null,
      disease: patientForm.disease,
      phone: patientForm.phone,
      doctor: patientForm.doctorId ? { id: parseInt(patientForm.doctorId) } : null
    }

    try {
      if (editingPatientId) {
        await api.updatePatient(editingPatientId, payload)
        showNotification('Patient record updated!')
      } else {
        await api.createPatient(payload)
        showNotification('New patient admitted/registered!')
      }
      setPatientForm({ name: '', age: '', disease: '', phone: '', doctorId: '' })
      setEditingPatientId(null)
      loadPatients()
      if (onRefreshData) onRefreshData()
    } catch (err) {
      console.error(err)
      showNotification('Error saving patient. Check backend status.', true)
    }
  }

  const handleDeletePatient = async (id) => {
    if (!window.confirm('Are you sure you want to delete this patient record?')) return
    try {
      await api.deletePatient(id)
      showNotification('Patient record removed')
      loadPatients()
      if (onRefreshData) onRefreshData()
    } catch (err) {
      console.error(err)
      showNotification('Error deleting patient.', true)
    }
  }

  const handleEditPatientClick = (patient) => {
    setEditingPatientId(patient.id)
    setPatientForm({
      name: patient.name || '',
      age: patient.age || '',
      disease: patient.disease || '',
      phone: patient.phone || '',
      doctorId: patient.doctor?.id ? String(patient.doctor.id) : ''
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Staff & Clinical Management Portal</h3>
              <p className="text-xs text-slate-400">Hospital Staff Administration & Clinical Directory Records</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notification Toast */}
        {notification && (
          <div className={`px-4 py-2.5 text-xs font-semibold flex items-center gap-2 ${
            notification.isError ? 'bg-rose-50 text-rose-700 border-b border-rose-200' : 'bg-emerald-50 text-emerald-800 border-b border-emerald-200'
          }`}>
            {notification.isError ? <AlertCircle className="w-4 h-4 shrink-0" /> : <Check className="w-4 h-4 shrink-0" />}
            <span>{notification.msg}</span>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-4">
          <button
            onClick={() => setActiveTab('doctors')}
            className={`pb-3 px-2 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'doctors'
                ? 'border-teal-600 text-teal-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            <span>Doctors Directory ({doctors.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('patients')}
            className={`pb-3 px-2 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'patients'
                ? 'border-teal-600 text-teal-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Admitted Patients ({patients.length})</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* TAB 1: DOCTORS */}
          {activeTab === 'doctors' && (
            <div className="space-y-6">
              
              {/* Doctor Form */}
              <form onSubmit={handleSaveDoctor} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-slate-900">
                    {editingDoctorId ? 'Edit Doctor Details' : 'Register New Doctor'}
                  </h4>
                  {editingDoctorId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingDoctorId(null)
                        setDoctorForm({ name: '', specialization: '', phone: '' })
                      }}
                      className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Doctor Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Dr. Vikram Malhotra"
                      value={doctorForm.name}
                      onChange={(e) => setDoctorForm({ ...doctorForm, name: e.target.value })}
                      required
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Specialization</label>
                    <input
                      type="text"
                      placeholder="e.g. Senior General Surgeon"
                      value={doctorForm.specialization}
                      onChange={(e) => setDoctorForm({ ...doctorForm, specialization: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">OPD Consultation Hours</label>
                    <input
                      type="text"
                      placeholder="e.g. 10:00 AM – 01:00 PM (Mon to Sat)"
                      value={doctorForm.phone}
                      onChange={(e) => setDoctorForm({ ...doctorForm, phone: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-bold transition-colors shadow-xs"
                  >
                    {editingDoctorId ? 'Update Doctor' : 'Add Doctor to DB'}
                  </button>
                </div>
              </form>

              {/* Doctors Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
                <div className="px-4 py-3 bg-slate-100/70 border-b border-slate-200 flex justify-between items-center">
                  <span className="font-bold text-xs text-slate-700 uppercase tracking-wider">
                    Registered Doctors in MySQL
                  </span>
                  <button
                    onClick={loadDoctors}
                    className="text-xs text-teal-700 hover:text-teal-900 font-semibold flex items-center gap-1"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingDoctors ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 font-semibold">
                      <tr>
                        <th className="px-4 py-2.5">ID</th>
                        <th className="px-4 py-2.5">Doctor Name</th>
                        <th className="px-4 py-2.5">Specialization</th>
                        <th className="px-4 py-2.5">OPD Schedule</th>
                        <th className="px-4 py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {doctors.map((doc) => (
                        <tr key={doc.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-bold text-slate-400">#{doc.id}</td>
                          <td className="px-4 py-3 font-bold text-slate-900">{doc.name}</td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200/50 font-semibold text-[11px]">
                              {doc.specialization}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-slate-600">{doc.phone}</td>
                          <td className="px-4 py-3 text-right space-x-1">
                            <button
                              onClick={() => handleEditDoctorClick(doc)}
                              className="p-1.5 text-slate-500 hover:text-teal-600 rounded-md hover:bg-slate-100"
                              title="Edit Doctor"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteDoctor(doc.id)}
                              className="p-1.5 text-slate-500 hover:text-rose-600 rounded-md hover:bg-slate-100"
                              title="Delete Doctor"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {doctors.length === 0 && !loadingDoctors && (
                        <tr>
                          <td colSpan="5" className="p-6 text-center text-slate-500">
                            No doctors registered in database yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: PATIENTS */}
          {activeTab === 'patients' && (
            <div className="space-y-6">
              
              {/* Patient Form */}
              <form onSubmit={handleSavePatient} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-slate-900">
                    {editingPatientId ? 'Edit Patient Record' : 'Admit / Register New Patient'}
                  </h4>
                  {editingPatientId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPatientId(null)
                        setPatientForm({ name: '', age: '', disease: '', phone: '', doctorId: '' })
                      }}
                      className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Patient Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Kumar"
                      value={patientForm.name}
                      onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                      required
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Age</label>
                    <input
                      type="number"
                      placeholder="e.g. 45"
                      value={patientForm.age}
                      onChange={(e) => setPatientForm({ ...patientForm, age: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Diagnosis / Disease</label>
                    <input
                      type="text"
                      placeholder="e.g. Appendicitis, Viral Fever"
                      value={patientForm.disease}
                      onChange={(e) => setPatientForm({ ...patientForm, disease: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
                    <input
                      type="text"
                      placeholder="e.g. 9826011223"
                      value={patientForm.phone}
                      onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Attending Doctor</label>
                    <select
                      value={patientForm.doctorId}
                      onChange={(e) => setPatientForm({ ...patientForm, doctorId: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    >
                      <option value="">-- Select Assigned Doctor --</option>
                      {doctors.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name} ({d.specialization})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-bold transition-colors shadow-xs"
                  >
                    {editingPatientId ? 'Update Patient Record' : 'Save Patient to DB'}
                  </button>
                </div>
              </form>

              {/* Patients Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
                <div className="px-4 py-3 bg-slate-100/70 border-b border-slate-200 flex justify-between items-center">
                  <span className="font-bold text-xs text-slate-700 uppercase tracking-wider">
                    Current Patient Records
                  </span>
                  <button
                    onClick={loadPatients}
                    className="text-xs text-teal-700 hover:text-teal-900 font-semibold flex items-center gap-1"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingPatients ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 font-semibold">
                      <tr>
                        <th className="px-4 py-2.5">ID</th>
                        <th className="px-4 py-2.5">Patient Name</th>
                        <th className="px-4 py-2.5">Age</th>
                        <th className="px-4 py-2.5">Diagnosis</th>
                        <th className="px-4 py-2.5">Attending Doctor</th>
                        <th className="px-4 py-2.5">Contact</th>
                        <th className="px-4 py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {patients.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3 font-bold text-slate-400">#{p.id}</td>
                          <td className="px-4 py-3 font-bold text-slate-900">{p.name}</td>
                          <td className="px-4 py-3 text-slate-600">{p.age ? `${p.age} yrs` : 'N/A'}</td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200/50 font-medium text-[11px]">
                              {p.disease || 'Under Observation'}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-semibold text-teal-800">
                            {p.doctor ? p.doctor.name : 'Unassigned'}
                          </td>
                          <td className="px-4 py-3 text-slate-600">{p.phone}</td>
                          <td className="px-4 py-3 text-right space-x-1">
                            <button
                              onClick={() => handleEditPatientClick(p)}
                              className="p-1.5 text-slate-500 hover:text-teal-600 rounded-md hover:bg-slate-100"
                              title="Edit Patient"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeletePatient(p.id)}
                              className="p-1.5 text-slate-500 hover:text-rose-600 rounded-md hover:bg-slate-100"
                              title="Delete Patient"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {patients.length === 0 && !loadingPatients && (
                        <tr>
                          <td colSpan="7" className="p-6 text-center text-slate-500">
                            No patient records in database yet.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  )
}
