package com.Simple.Ai.service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StreamUtils;

@Service
public class HospitalDocService {

	private String hospitalInformation;
	
	public HospitalDocService() throws IOException{
		
		ClassPathResource resource = new ClassPathResource("hospital_info.txt");
		
		this.hospitalInformation = StreamUtils.copyToString(resource.getInputStream(),StandardCharsets.UTF_8);
		
	}
	
	public String getHospitalInformatiom() {
		return hospitalInformation;
	}
	
}
