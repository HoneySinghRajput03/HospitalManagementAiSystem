package com.Simple.Ai.service;

import java.util.List;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import com.Simple.Ai.entity.Doctor;
import com.Simple.Ai.entity.Patient;
import com.Simple.Ai.repository.PatientRepository;

@Service
@RequiredArgsConstructor
public class PatientService {

	private final PatientRepository patientRepository;
	private final DoctorService doctorService;

	public Patient create(Patient patient) {
		patient.setId(null);
		patient.setDoctor(findDoctor(patient));
		return patientRepository.save(patient);
	}

	public List<Patient> findAll() {
		return patientRepository.findAll();
	}

	public Patient findById(Long id) {
		return patientRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Patient not found: " + id));
	}

	public Patient update(Long id, Patient patient) {
		Patient existing = patientRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Patient not found: " + id));

		existing.setName(patient.getName());
		existing.setAge(patient.getAge());
		existing.setDisease(patient.getDisease());
		existing.setPhone(patient.getPhone());
		existing.setDoctor(findDoctor(patient));

		return patientRepository.save(existing);
	}

	public void delete(Long id) {
		patientRepository.delete(findById(id));
	}

	private Doctor findDoctor(Patient patient) {
		if (patient.getDoctor() == null || patient.getDoctor().getId() == null) {
			return null;
		}
		return doctorService.findById(patient.getDoctor().getId());
	}

}
