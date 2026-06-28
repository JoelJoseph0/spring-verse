package com.springverse.coderunner.service;

import com.springverse.coderunner.dto.ChatRequest;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class AiService {

    private final ChatClient chatClient;

    public AiService(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    public String askAi(ChatRequest request) {

        return chatClient.prompt()
                .user(request.getMessage())
                .call()
                .content();
    }
}