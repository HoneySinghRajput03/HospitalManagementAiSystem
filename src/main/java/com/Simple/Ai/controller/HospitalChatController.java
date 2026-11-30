package com.Simple.Ai.controller;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;


@RestController
@CrossOrigin(origins = "*")
public class HospitalChatController {

	private final ChatClient chatClient;

	public HospitalChatController (ChatClient.Builder chatBuilder) {
		this.chatClient = chatBuilder.build();
	}
	
	@GetMapping("/chat")
	public String userChat(@RequestParam String message) {
		return chatClient.prompt().user(message)
				.system("You are hospital software\n"
						+ "\n"
						+ "			answer only the questions related to patient & doctor,\n"
						+ "\n"
						+ "			hospital, staff, services, or any questions related to\n"
						+ "\n"
						+ "			hospital. Other questions which are not related to\n"
						+ "\n"
						+ "			hospital don't answer them.\n"
						+ "\n"
						+ "			don't use any abusive language or any word.\n"
						+ "\n"
						+ "			answer them politely." )
				.call().content();
	}

}
