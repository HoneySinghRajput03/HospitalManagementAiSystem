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

import com.Simple.Ai.entity.Doctor;
import com.Simple.Ai.service.DoctorService;

@RestController
@RequiredArgsConstructor
@RequestMapping("/doctors")
@CrossOrigin(origins = "*")
public class DoctorController {

	private final DoctorService doctorService;

	@PostMapping
	public Doctor create(@RequestBody Doctor doctor) {
		return doctorService.create(doctor);
	}

	@GetMapping
	public List<Doctor> findAll() {
		return doctorService.findAll();
	}

	@GetMapping("/{id}")
	public Doctor findById(@PathVariable Long id) {
		return doctorService.findById(id);
	}

	@PutMapping("/{id}")
	public Doctor update(@PathVariable Long id, @RequestBody Doctor doctor) {
		return doctorService.update(id, doctor);
	}

	@DeleteMapping("/{id}")
	public void delete(@PathVariable Long id) {
		doctorService.delete(id);
	}

}
