package com.Simple.Ai.tools;

import java.util.List;

import lombok.RequiredArgsConstructor;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

import com.Simple.Ai.entity.Doctor;
import com.Simple.Ai.entity.Patient;
import com.Simple.Ai.service.DoctorService;
import com.Simple.Ai.service.PatientService;

@Component
@RequiredArgsConstructor
public class HospitalTools {

	private final DoctorService doctorService;
	private final PatientService patientService;

	@Tool(description = "Find all doctors in the hospital")
	public List<Doctor> findAllDoctors() {
		return doctorService.findAll();
	}

	@Tool(description = "Find a doctor by id")
	public Doctor findDoctorById(@ToolParam(description = "Doctor id") Long id) {
		return doctorService.findById(id);
	}

	@Tool(description = "Find all patients in the hospital")
	public List<Patient> findAllPatients() {
		return patientService.findAll();
	}

	@Tool(description = "Find a patient by id")
	public Patient findPatientById(@ToolParam(description = "Patient id") Long id) {
		return patientService.findById(id);
	}

}
