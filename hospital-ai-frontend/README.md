# CityCare Multispeciality Hospital - AI Frontend

A modern, responsive React + Tailwind CSS frontend for the **Spring AI Hospital Management System**.

## 🌟 Features

1. **AI Assistant Drawer (Spring AI Connected)**:
   - Floating AI chat assistant connected directly to `http://localhost:8080/api/v1/hospital/ask`.
   - Supports tool-calling responses (e.g. querying active doctors and patients from MySQL).
   - Formatted markdown tables, quick suggestion chips, conversation history.

2. **Live Doctors Directory**:
   - Fetches verified doctors in real-time from `GET /doctors` (e.g., Dr. Vinod Kambali, Dr. Uncle Singh).
   - Instant "Ask AI About Doctor" trigger.
   - Search & filtering by name or specialization.

3. **Medical Departments Showcase**:
   - 12 core clinical departments (General Medicine, General Surgery, Cardiology, Orthopaedics, Paediatrics, etc.).
   - One-click AI questions for each department's facilities and services.

4. **Staff & Patient Management Portal**:
   - **Doctors Tab**: Add, Edit, Delete doctors (`/doctors`).
   - **Patients Tab**: Add, Edit, Delete patients with attending doctor assignment (`/patients`).

5. **Hospital Guidelines & Handbook**:
   - OPD consultation hours, emergency desk, visiting hours, and cashless TPA insurance policies.

## 🚀 How to Run

### 1. Ensure Spring Boot Backend is Running
Make sure the backend is active on port `8080`:
```bash
mvn spring-boot:run
```

### 2. Start the React Frontend
```bash
cd hospital-ai-frontend
npm run dev
```

Open your browser at: **`http://localhost:5173`**
