import React from 'react'
import {
  Heart,
  Activity,
  Bone,
  Scissors,
  Baby,
  Sparkle,
  Headphones,
  Eye,
  Microscope,
  Layers,
  Smile,
  Stethoscope,
  ArrowUpRight,
} from 'lucide-react'

const DEPARTMENTS = [
  {
    name: 'General Medicine',
    icon: Stethoscope,
    desc: 'Consultation for common illnesses, fever, infections, hypertension, diabetes, and preventive checkups.',
    query: 'Tell me about General Medicine services and available physicians',
  },
  {
    name: 'General Surgery',
    icon: Scissors,
    desc: 'Expert surgical consultation, pre-operative evaluation, laparoscopy, and post-operative recovery.',
    query: 'Who are the general surgeons in the hospital?',
  },
  {
    name: 'Cardiology',
    icon: Heart,
    desc: 'Comprehensive cardiac care, ECG, hypertension monitoring, and heart health evaluations.',
    query: 'What cardiology facilities and tests are available?',
  },
  {
    name: 'Orthopaedics',
    icon: Bone,
    desc: 'Advanced care for bone fractures, joint pain, ligament reconstruction, and sports injuries.',
    query: 'What orthopaedic treatments and fracture care do you provide?',
  },
  {
    name: 'Paediatrics',
    icon: Baby,
    desc: 'Compassionate pediatric consultations, newborn care, growth assessment, and routine vaccinations.',
    query: 'What are the paediatric and vaccination timings?',
  },
  {
    name: 'Gynaecology & Obstetrics',
    icon: Activity,
    desc: 'Complete women’s healthcare, antenatal guidance, maternity care, and fertility counseling.',
    query: 'Tell me about maternity and gynaecology services',
  },
  {
    name: 'Dermatology',
    icon: Sparkle,
    desc: 'Specialized clinical care for skin diseases, acne, rashes, allergies, hair, and nail health.',
    query: 'Are dermatologist consultations available?',
  },
  {
    name: 'ENT (Ear, Nose & Throat)',
    icon: Headphones,
    desc: 'Diagnostic and therapeutic care for hearing, sinus infections, voice problems, and throat disorders.',
    query: 'What ENT consultations and hearing assessments do you offer?',
  },
  {
    name: 'Radiology & Imaging',
    icon: Layers,
    desc: 'State-of-the-art diagnostic digital X-ray, ultrasonography (USG), and clinical imaging facilities.',
    query: 'What are the Radiology and X-Ray reporting hours?',
  },
  {
    name: 'Pathology & Laboratory',
    icon: Microscope,
    desc: 'Automated blood tests, biochemistry, urine profiles, microbiology, and fast pathology reports.',
    query: 'How can I get my pathology and blood test reports?',
  },
  {
    name: 'Ophthalmology',
    icon: Eye,
    desc: 'Comprehensive eye examinations, visual acuity testing, cataract evaluation, and eye care.',
    query: 'What are the eye clinic and vision assessment timings?',
  },
  {
    name: 'Dentistry',
    icon: Smile,
    desc: 'Preventive dental cleaning, oral cavity assessment, restorations, and dental health advice.',
    query: 'What dental care services are offered at CityCare?',
  },
]

export default function DepartmentsSection({ onAskAi }) {
  return (
    <section id="departments" className="py-16 sm:py-20 border-t border-[#DAD7CD]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-block text-[11px] font-bold tracking-[0.16em] uppercase text-[#344E41] bg-[#A3B18A]/25 border border-[#A3B18A]/70 px-3.5 py-1 rounded-full">
            Clinical Excellence
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#344E41] tracking-tight">
            Specialized Medical Departments
          </h2>
          <p className="text-[#4A5A51] text-sm sm:text-base leading-relaxed">
            Our multi-disciplinary teams work collaboratively across all core clinical services. Click any department to query our AI about doctors, facilities, and procedures.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {DEPARTMENTS.map((dept, index) => {
            const IconComponent = dept.icon
            const isEven = index % 2 === 0
            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 border border-[#DAD7CD] shadow-xs hover:shadow-md hover:border-[#A3B18A] transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-4 shadow-xs group-hover:scale-105 transition-transform ${isEven ? 'bg-[#344E41]' : 'bg-[#588157]'
                      }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="font-editorial font-bold text-lg text-[#344E41] group-hover:text-[#588157] transition-colors">
                    {dept.name}
                  </h3>
                  <p className="text-xs text-[#4A5A51] mt-2 leading-relaxed">
                    {dept.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#DAD7CD]/70 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onAskAi(dept.query)}
                    className="text-xs font-bold text-[#588157] hover:text-[#344E41] flex items-center gap-1 group-hover:underline"
                  >
                    <span>Ask AI About This</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] text-[#6B7A70] uppercase font-bold tracking-wider">Active</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
