package com.springverse.springverse_backend.ai.controller;

import com.springverse.springverse_backend.ai.dto.AiChatRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AiController {

    private final ChatClient.Builder builder;

    private ChatClient chatClient() {
        return builder.build();
    }

    @GetMapping
    public String chatGet(@RequestParam String message) {
        return ask(message);
    }

    @PostMapping("/chat")
    public String chatPost(@RequestBody AiChatRequest request) {
        return ask(request.getMessage());
    }

    private String ask(String message) {
        if (message == null || message.trim().isEmpty()) {
            return "Please ask a valid question.";
        }

        return chatClient()
                .prompt()
                .system("""
                        You are SpringVerse AI Tutor.
                        Help users learn Java, Spring Boot, REST APIs, JPA, Spring AI and Agentic AI.
                        Explain clearly, practically, and with small examples when useful.
                        """)
                .user(message)
                .call()
                .content();
    }
}