package com.Simple.Ai.controller;

import java.util.List;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Simple.Ai.entity.Patient;
import com.Simple.Ai.service.PatientService;

@RestController
@RequiredArgsConstructor
@RequestMapping("/patients")
@CrossOrigin(origins = "*")
public class PatientController {

	private final PatientService patientService;

	@PostMapping
	public Patient create(@RequestBody Patient patient) {
		return patientService.create(patient);
	}

	@GetMapping
	public List<Patient> findAll() {
		return patientService.findAll();
	}

	@GetMapping("/{id}")
	public Patient findById(@PathVariable Long id) {
		return patientService.findById(id);
	}

	@PutMapping("/{id}")
	public Patient update(@PathVariable Long id, @RequestBody Patient patient) {
		return patientService.update(id, patient);
	}

	@DeleteMapping("/{id}")
	public void delete(@PathVariable Long id) {
		patientService.delete(id);
	}

}
