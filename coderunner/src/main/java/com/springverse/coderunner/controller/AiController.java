package com.springverse.coderunner.controller;

import com.springverse.coderunner.dto.ChatRequest;
import com.springverse.coderunner.service.AiService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class AiController {

    private final AiService aiService;

    public AiController(AiService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/chat")
    public String chat(@RequestBody ChatRequest request) {
        return aiService.askAi(request);
    }
}