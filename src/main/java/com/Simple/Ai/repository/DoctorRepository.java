package com.Simple.Ai.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Simple.Ai.entity.Doctor;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {

}
