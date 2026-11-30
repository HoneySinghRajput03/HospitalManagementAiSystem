import React, { useState, useEffect } from 'react'
import { api } from '../services/api'
import { Stethoscope, Phone, Clock, Search, RefreshCw, UserCheck, Bot, UserPlus } from 'lucide-react'

export default function DoctorDirectory({ onAskAi, onOpenAdmin }) {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const fetchDoctors = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await api.getDoctors()
      setDoctors(data || [])
    } catch (err) {
      console.error(err)
      setError('Unable to connect to http://localhost:8080/doctors. Make sure Spring Boot is running.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDoctors()
  }, [])

  const filteredDoctors = doctors.filter((doc) => {
    const q = searchQuery.toLowerCase()
    return (
      doc.name?.toLowerCase().includes(q) ||
      doc.specialization?.toLowerCase().includes(q) ||
      doc.phone?.toLowerCase().includes(q)
    )
  })

  return (
    <section id="doctors" className="py-20 sm:py-28 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <span className="text-xs font-bold tracking-wider uppercase text-teal-700 bg-teal-100/70 border border-teal-200 px-3.5 py-1.5 rounded-full shadow-xs">
              Live Staff Directory
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our Medical Specialists
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl leading-relaxed">
              Verified clinical roster with live consultation status. Consult our medical specialists or ask our AI assistant for instant scheduling details.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchDoctors}
              className="p-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors shadow-sm"
              title="Refresh Doctors List"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-2 px-4 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/20 transition-all active:scale-95"
            >
              <UserPlus className="w-4 h-4" />
              <span>Manage Doctors</span>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8 max-w-md relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search doctor by name or specialization..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-800"
          />
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="p-12 text-center bg-slate-50 rounded-2xl border border-slate-200">
            <RefreshCw className="w-8 h-8 text-teal-600 animate-spin mx-auto mb-3" />
            <p className="text-sm font-semibold text-slate-700">Loading verified doctors from database...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center bg-rose-50 border border-rose-200 rounded-2xl text-rose-700 space-y-3">
            <p className="text-sm font-semibold">{error}</p>
            <p className="text-xs text-rose-600">Please verify Spring Boot backend is active on port 8080.</p>
            <button
              onClick={fetchDoctors}
              className="px-4 py-1.5 text-xs font-semibold bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors"
            >
              Retry Connection
            </button>
          </div>
        ) : filteredDoctors.length === 0 ? (
          <div className="p-12 text-center bg-slate-50 rounded-2xl border border-slate-200">
            <p className="text-slate-600 font-medium text-sm">No doctors found matching "{searchQuery}".</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-teal-400 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700 font-bold text-base">
                      {doc.name ? doc.name.replace('Dr.', '').trim().slice(0, 2).toUpperCase() : 'DR'}
                    </div>
                    <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                      ID #{doc.id}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-1">
                    {doc.name}
                  </h3>

                  <div className="inline-block px-2.5 py-1 rounded-md bg-teal-50 border border-teal-200/60 text-teal-800 text-xs font-semibold mb-4">
                    {doc.specialization || 'Consultant Specialist'}
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                      <span className="font-semibold text-slate-700">{doc.phone || '09:00 AM – 01:00 PM (Mon-Sat)'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-600 font-medium">
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Available for consultation & surgery</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex gap-2">
                  <button
                    onClick={() => onAskAi(`Tell me about ${doc.name} and their schedule`)}
                    className="flex-1 py-2 px-3 text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>Ask AI About Doctor</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  )
}
