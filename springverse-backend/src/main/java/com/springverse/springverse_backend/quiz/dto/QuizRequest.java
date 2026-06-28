package com.springverse.springverse_backend.quiz.dto;

import lombok.Data;

import java.util.List;

@Data
public class QuizRequest {
    private String question;
    private Integer xpReward;
    private List<OptionRequest> options;

    @Data
    public static class OptionRequest {
        private String text;
        private boolean correct;
    }
}