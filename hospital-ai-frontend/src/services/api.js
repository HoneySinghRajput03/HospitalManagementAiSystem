const BASE_URL = '' // Uses Vite reverse proxy to http://localhost:8080

export const api = {
  // Hospital AI endpoint (with Tools and RAG)
  async askHospitalAi(message) {
    try {
      const res = await fetch(`${BASE_URL}/api/v1/hospital/ask?message=${encodeURIComponent(message)}`)
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}: ${res.statusText}`)
      }
      return await res.text()
    } catch (err) {
      console.error('AI Ask error:', err)
      throw err
    }
  },

  // Doctors API
  async getDoctors() {
    const res = await fetch(`${BASE_URL}/doctors`)
    if (!res.ok) throw new Error('Failed to fetch doctors')
    return await res.json()
  },

  async createDoctor(doctor) {
    const res = await fetch(`${BASE_URL}/doctors`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(doctor)
    })
    if (!res.ok) throw new Error('Failed to create doctor')
    return await res.json()
  },

  async updateDoctor(id, doctor) {
    const res = await fetch(`${BASE_URL}/doctors/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(doctor)
    })
    if (!res.ok) throw new Error('Failed to update doctor')
    return await res.json()
  },

  async deleteDoctor(id) {
    const res = await fetch(`${BASE_URL}/doctors/${id}`, {
      method: 'DELETE'
    })
    if (!res.ok) throw new Error('Failed to delete doctor')
    return true
  },

  // Patients API
  async getPatients() {
    const res = await fetch(`${BASE_URL}/patients`)
    if (!res.ok) throw new Error('Failed to fetch patients')
    return await res.json()
  },

  async createPatient(patient) {
    const res = await fetch(`${BASE_URL}/patients`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patient)
    })
    if (!res.ok) throw new Error('Failed to create patient')
    return await res.json()
  },

  async updatePatient(id, patient) {
    const res = await fetch(`${BASE_URL}/patients/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patient)
    })
    if (!res.ok) throw new Error('Failed to update patient')
    return await res.json()
  },

  async deletePatient(id) {
    const res = await fetch(`${BASE_URL}/patients/${id}`, {
      method: 'DELETE'
    })
    if (!res.ok) throw new Error('Failed to delete patient')
    return true
  }
}
