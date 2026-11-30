package com.Simple.Ai.service;

import java.util.List;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import com.Simple.Ai.entity.Doctor;
import com.Simple.Ai.repository.DoctorRepository;

@Service
@RequiredArgsConstructor
public class DoctorService {

	private final DoctorRepository doctorRepository;

	public Doctor create(Doctor doctor) {
		doctor.setId(null);
		return doctorRepository.save(doctor);
	}

	public List<Doctor> findAll() {
		return doctorRepository.findAll();
	}

	public Doctor findById(Long id) {
		return doctorRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Doctor not found: " + id));
	}

	public Doctor update(Long id, Doctor doctor) {
		Doctor existing = doctorRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Doctor not found: " + id));

		existing.setName(doctor.getName());
		existing.setSpecialization(doctor.getSpecialization());
		existing.setPhone(doctor.getPhone());

		return doctorRepository.save(existing);
	}

	public void delete(Long id) {
		doctorRepository.delete(findById(id));
	}

}
