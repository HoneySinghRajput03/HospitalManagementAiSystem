package com.Simple.Ai.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Simple.Ai.entity.Patient;

public interface PatientRepository extends JpaRepository<Patient, Long> {

}
