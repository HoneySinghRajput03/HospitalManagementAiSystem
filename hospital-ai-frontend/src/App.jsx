import React, { useState, useEffect, useMemo, useCallback } from 'react'
import {
  Search,
  Calendar,
  Bot,
  Users,
  ClipboardList,
  Stethoscope,
  Building2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import { api } from './services/api'
import DnaBackdrop from './components/DnaBackdrop'
import PortalHeader from './components/PortalHeader'
import PatientPortalView from './components/PatientPortalView'
import RegistrationDeskView from './components/RegistrationDeskView'
import AdminPortalView from './components/AdminPortalView'
import DoctorPortalView from './components/DoctorPortalView'
import HeroSection from './components/HeroSection'
import DepartmentsSection from './components/DepartmentsSection'
import HospitalInfoSection from './components/HospitalInfoSection'
import Footer from './components/Footer'
import AIAssistantDrawer from './components/AIAssistantDrawer'
import FloatingAiMascot from './components/FloatingAiMascot'
import { PatientModal, BookAppointmentModal } from './components/QuickModals'
import { FadeSlide } from './components/MotionBits'

const ROLE_SUBTABS = {
  patient: [
    { id: 'find-doctors', label: 'Find Doctors', icon: Search },
    { id: 'my-appointments', label: 'My Appointments', icon: Calendar },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Bot },
  ],
  desk: [
    { id: 'walk-ins', label: 'Patients & Walk-Ins', icon: Users },
    { id: 'appointments', label: "Today's Appointments", icon: Calendar },
    { id: 'board', label: 'Doctor Availability Board', icon: Stethoscope },
  ],
  admin: [
    { id: 'doctors', label: 'Doctors Directory', icon: Stethoscope },
    { id: 'patients', label: 'Patients Registry', icon: Users },
    { id: 'hospital-info', label: 'Hospital Info & AI', icon: Building2 },
  ],
  doctor: [
    { id: 'queue', label: 'My Schedule & Patients', icon: ClipboardList },
    { id: 'ai-assistant', label: 'AI Clinical Assistant', icon: Bot },
  ],
}

export default function App() {
  const [activeRole, setActiveRole] = useState('patient')
  const [activeSubTab, setActiveSubTab] = useState('find-doctors')

  const [doctors, setDoctors] = useState([])
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)

  const [selectedPatientId, setSelectedPatientId] = useState(null)
  const [consultationDate, setConsultationDate] = useState(() => new Date().toISOString().split('T')[0])
  const [appointmentDates, setAppointmentDates] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hospital_appointment_dates') || '{}')
    } catch {
      return {}
    }
  })

  // Modals & AI Drawer
  const [isAiOpen, setIsAiOpen] = useState(false)
  const [initialAiQuery, setInitialAiQuery] = useState('')
  const [patientModalState, setPatientModalState] = useState({ open: false, data: null, title: 'Register New Patient' })
  const [bookingModalState, setBookingModalState] = useState({ open: false, patient: null, defaultDoctorId: '' })
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, isError = false) => {
    setToast({ message, isError })
    setTimeout(() => setToast(null), 3500)
  }, [])

  const loadAllData = useCallback(async () => {
    setLoading(true)
    try {
      const [docsData, patsData] = await Promise.all([api.getDoctors(), api.getPatients()])
      setDoctors(docsData || [])
      setPatients(patsData || [])
      setSelectedPatientId((prev) => {
        if (prev && (patsData || []).some((p) => p.id === prev)) return prev
        return patsData?.[0]?.id ?? null
      })
    } catch (err) {
      console.error(err)
      showToast('Unable to reach backend at http://localhost:8080', true)
    } finally {
      setLoading(false)
    }
  }, [showToast])

  useEffect(() => {
    loadAllData()
  }, [loadAllData])

  const selectedPatient = useMemo(
    () => patients.find((p) => p.id === selectedPatientId) || patients[0] || null,
    [patients, selectedPatientId]
  )

  const handleSelectRole = (roleId) => {
    setActiveRole(roleId)
    setActiveSubTab(ROLE_SUBTABS[roleId][0].id)
  }

  const handleOpenAi = (query = '') => {
    setInitialAiQuery(query)
    setIsAiOpen(true)
  }

  const saveAppointmentDate = (patientId, date) => {
    const updated = { ...appointmentDates, [patientId]: date }
    setAppointmentDates(updated)
    localStorage.setItem('hospital_appointment_dates', JSON.stringify(updated))
  }

  // Patient CRUD
  const handleSavePatientModal = async (payload) => {
    try {
      if (patientModalState.data?.id) {
        await api.updatePatient(patientModalState.data.id, payload)
        showToast('Patient record updated successfully!')
      } else {
        const created = await api.createPatient(payload)
        if (created?.id) setSelectedPatientId(created.id)
        showToast('New patient registered!')
      }
      await loadAllData()
    } catch (err) {
      console.error(err)
      showToast('Failed to save patient record.', true)
    }
  }

  const handleDeletePatient = async (id) => {
    if (!window.confirm('Are you sure you want to remove this patient record?')) return
    try {
      await api.deletePatient(id)
      showToast('Patient record deleted.')
      await loadAllData()
    } catch (err) {
      console.error(err)
      showToast('Failed to delete patient record.', true)
    }
  }

  const handleUpdateProfile = async (id, payload) => {
    try {
      await api.updatePatient(id, payload)
      showToast('Profile saved to database!')
      await loadAllData()
    } catch (err) {
      console.error(err)
      showToast('Failed to update profile.', true)
    }
  }

  // Booking / Slot assignment
  const handleAssignDoctorToPatient = async (patient, doctorId, date) => {
    try {
      await api.updatePatient(patient.id, {
        name: patient.name,
        age: patient.age,
        disease: patient.disease,
        phone: patient.phone,
        doctor: doctorId ? { id: doctorId } : null,
      })
      if (doctorId && date) {
        saveAppointmentDate(patient.id, date)
      }
      showToast(doctorId ? `Consultation slot booked for ${patient.name}!` : 'Consultation slot cancelled.')
      await loadAllData()
    } catch (err) {
      console.error(err)
      showToast('Could not update consultation slot.', true)
    }
  }

  const handlePatientBookDoctor = (doc) => {
    if (!selectedPatient) {
      showToast('Please register a patient first to book a slot.', true)
      setPatientModalState({ open: true, data: null, title: 'Register New Patient' })
      return
    }
    setBookingModalState({ open: true, patient: selectedPatient, defaultDoctorId: doc.id })
  }

  // Doctor CRUD
  const handleSaveDoctor = async (editingId, payload) => {
    try {
      if (editingId) {
        await api.updateDoctor(editingId, payload)
        showToast('Doctor details updated!')
      } else {
        await api.createDoctor(payload)
        showToast('New doctor added to directory!')
      }
      await loadAllData()
    } catch (err) {
      console.error(err)
      showToast('Failed to save doctor details.', true)
    }
  }

  const handleDeleteDoctor = async (id) => {
    if (!window.confirm('Delete this doctor? Unassign linked patients first if any.')) return
    try {
      await api.deleteDoctor(id)
      showToast('Doctor removed from directory.')
      await loadAllData()
    } catch (err) {
      console.error(err)
      showToast('Cannot delete doctor while patients are assigned.', true)
    }
  }

  return (
    <div id="portal-top" className="relative min-h-screen w-full overflow-x-hidden text-[#22332B]">
      {/* Sweeping DNA Double-Helix Background */}
      <DnaBackdrop />

      {/* Notification Toast */}
      {toast && (
        <div
          className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full shadow-lg border text-xs font-bold flex items-center gap-2 transition-all ${
            toast.isError
              ? 'bg-rose-50 text-rose-800 border-rose-200'
              : 'bg-white text-[#344E41] border-[#A3B18A]'
          }`}
        >
          {toast.isError ? <AlertCircle className="w-4 h-4 text-rose-600" /> : <CheckCircle2 className="w-4 h-4 text-[#588157]" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Top Portal Navigation */}
      <PortalHeader
        activeRole={activeRole}
        onSelectRole={handleSelectRole}
        subTabs={ROLE_SUBTABS[activeRole]}
        activeSubTab={activeSubTab}
        onSelectSubTab={setActiveSubTab}
        rightAction={
          activeRole === 'patient'
            ? {
                label: 'My Profile',
                active: activeSubTab === 'my-profile',
                onClick: () => setActiveSubTab('my-profile'),
              }
            : null
        }
      />

      {/* Main Content Area */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        {activeRole === 'patient' && (
          <FadeSlide key={`patient-${activeSubTab}`}>
            <PatientPortalView
              activeTab={activeSubTab}
              doctors={doctors}
              patients={patients}
              selectedPatient={selectedPatient}
              onSelectPatientId={setSelectedPatientId}
              consultationDate={consultationDate}
              onChangeDate={setConsultationDate}
              appointmentDates={appointmentDates}
              onBookSlot={handlePatientBookDoctor}
              onCancelSlot={(pat) => handleAssignDoctorToPatient(pat, null, null)}
              onUpdateProfile={handleUpdateProfile}
              onOpenNewPatientModal={() =>
                setPatientModalState({ open: true, data: null, title: 'Register New Patient' })
              }
              onOpenAi={handleOpenAi}
              loading={loading}
            />
          </FadeSlide>
        )}

        {activeRole === 'desk' && (
          <RegistrationDeskView
            activeTab={activeSubTab}
            patients={patients}
            doctors={doctors}
            appointmentDates={appointmentDates}
            onOpenNewPatient={() =>
              setPatientModalState({ open: true, data: null, title: 'Register Walk-In Patient' })
            }
            onEditPatient={(p) =>
              setPatientModalState({ open: true, data: p, title: 'Edit Patient Record' })
            }
            onDeletePatient={handleDeletePatient}
            onOpenBookModal={(p) =>
              setBookingModalState({ open: true, patient: p, defaultDoctorId: p.doctor?.id || '' })
            }
          />
        )}

        {activeRole === 'admin' && (
          <AdminPortalView
            activeTab={activeSubTab}
            doctors={doctors}
            patients={patients}
            onSaveDoctor={handleSaveDoctor}
            onDeleteDoctor={handleDeleteDoctor}
            onOpenNewPatient={() =>
              setPatientModalState({ open: true, data: null, title: 'Register New Patient' })
            }
            onEditPatient={(p) =>
              setPatientModalState({ open: true, data: p, title: 'Edit Patient Record' })
            }
            onDeletePatient={handleDeletePatient}
            onOpenAi={handleOpenAi}
          />
        )}

        {activeRole === 'doctor' && (
          <DoctorPortalView
            activeTab={activeSubTab}
            doctors={doctors}
            patients={patients}
          />
        )}

        {/* Quick Section Jump Strip */}
        <div className="pt-10 pb-2 flex flex-wrap items-center justify-center gap-2.5 text-xs">
          <a
            href="#overview"
            className="px-4 py-1.5 rounded-full bg-white border border-[#DAD7CD] text-[#344E41] font-semibold hover:border-[#588157] hover:text-[#588157] transition-all shadow-xs"
          >
            Hospital Overview
          </a>
          <a
            href="#departments"
            className="px-4 py-1.5 rounded-full bg-white border border-[#DAD7CD] text-[#344E41] font-semibold hover:border-[#588157] hover:text-[#588157] transition-all shadow-xs"
          >
            Departments (12)
          </a>
          <a
            href="#services"
            className="px-4 py-1.5 rounded-full bg-white border border-[#DAD7CD] text-[#344E41] font-semibold hover:border-[#588157] hover:text-[#588157] transition-all shadow-xs"
          >
            OPD &amp; Guidelines
          </a>
          <a
            href="#about"
            className="px-4 py-1.5 rounded-full bg-white border border-[#DAD7CD] text-[#344E41] font-semibold hover:border-[#588157] hover:text-[#588157] transition-all shadow-xs"
          >
            Contacts &amp; Info
          </a>
        </div>
      </main>

      {/* Scrollable Hospital Information Sections */}
      <div className="relative z-10">
        <HeroSection
          onOpenAi={handleOpenAi}
          onOpenDoctors={() => {
            setActiveRole('patient')
            setActiveSubTab('find-doctors')
            document.getElementById('portal-top')?.scrollIntoView({ behavior: 'smooth' })
          }}
        />
        <DepartmentsSection onAskAi={handleOpenAi} />
        <HospitalInfoSection onAskAi={handleOpenAi} />
        <Footer
          onOpenAi={handleOpenAi}
          onOpenAdmin={() => {
            setActiveRole('admin')
            setActiveSubTab('doctors')
            document.getElementById('portal-top')?.scrollIntoView({ behavior: 'smooth' })
          }}
        />
      </div>

      {/* Floating Bottom-Right AI Robot Mascot */}
      <FloatingAiMascot onOpenAi={handleOpenAi} />

      {/* Slide-Over AI Drawer */}
      <AIAssistantDrawer
        isOpen={isAiOpen}
        onClose={() => {
          setIsAiOpen(false)
          setInitialAiQuery('')
        }}
        initialQuery={initialAiQuery}
      />

      {/* Shared Patient Create / Edit Modal */}
      <PatientModal
        isOpen={patientModalState.open}
        onClose={() => setPatientModalState({ open: false, data: null, title: 'Register New Patient' })}
        onSubmit={handleSavePatientModal}
        doctors={doctors}
        initialData={patientModalState.data}
        title={patientModalState.title}
      />

      {/* Shared Appointment Booking Modal */}
      <BookAppointmentModal
        isOpen={bookingModalState.open}
        onClose={() => setBookingModalState({ open: false, patient: null, defaultDoctorId: '' })}
        patient={bookingModalState.patient}
        doctors={doctors}
        defaultDoctorId={bookingModalState.defaultDoctorId}
        defaultDate={consultationDate}
        onConfirm={handleAssignDoctorToPatient}
      />
    </div>
  )
}
