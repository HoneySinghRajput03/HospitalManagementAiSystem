package com.Simple.Ai.controller;

import java.util.Map;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.chat.prompt.PromptTemplate;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

 
import com.Simple.Ai.service.DoctorService;
import com.Simple.Ai.service.HospitalDocService;
import com.Simple.Ai.service.PatientService;
import com.Simple.Ai.tools.HospitalTools;

@RestController
@RequestMapping("/api/v1/hospital")
@CrossOrigin(origins = "*")
public class HospitalController {

	
	private HospitalDocService hservice;
	
	private ChatClient chatClient;
	
	private HospitalTools hospitalTools;
	
	private DoctorService doctorService;
	
	private PatientService patientService;
	 
	
	
			private String system = """

			You are hospital software

			answer only the questions related to patient & doctor,

			hospital, staff, services, or any questions related to

			hospital. Other questions which are not related to

			hospital don't answer them.

			don't use any abusive language or any word.

			answer them politely.

		""";
			
			
			
			 private static final String HOSPITAL_TEMPLATE = """
				        HOSPITAL INFORMATION:
				        {hospitalData}
				        USER QUESTION:
				        {question}
				        Instructions:
				        1. If the user asks about doctors, finding a doctor, listing all doctors, or staff, ALWAYS immediately call the `findAllDoctors` tool to fetch doctor records from the database. Do not ask the user for a department or hospital name first.
				        2. If the user asks about patients, ALWAYS use the available patient tools to fetch patient records from the database.
				        3. For general hospital questions (facilities, visiting hours, general services), answer using the supplied hospital information handbook.
				        4. Answer naturally, politely, and professionally. Never mention tool names, method calls, status codes, JPA, MySQL, or internal database technicalities.
				        5. If the answer is unavailable, say so politely.
				    """;
			
			public HospitalController(HospitalDocService hService, PatientService patientService, 
					DoctorService doctorService, ChatClient.Builder chatClient, HospitalTools hospitalTools) {
				
				this.doctorService = doctorService;
				this.patientService = patientService;
				this.hservice = hService;
				this.hospitalTools = hospitalTools;
				this.chatClient = chatClient.defaultSystem(system).defaultTools(hospitalTools).build();
				
			}
			
			
			
			
			
			@GetMapping("/ask")	
			public String chatWork(@RequestParam String message) {
				
				PromptTemplate template = new PromptTemplate(HOSPITAL_TEMPLATE);
				
				Prompt prompt = template.create(Map.of("hospitalData",hservice.getHospitalInformatiom()
						,"question", message));
				
				return chatClient.prompt(prompt).user(message).call().content();
				
			}
			
			
			
			
			
			
			
}
