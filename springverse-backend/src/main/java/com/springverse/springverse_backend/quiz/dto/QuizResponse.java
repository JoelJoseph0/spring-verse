package com.springverse.springverse_backend.quiz.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class QuizResponse {
    private Long id;
    private String question;
    private Integer xpReward;
    private List<OptionResponse> options;

    @Data
    @Builder
    public static class OptionResponse {
        private Long id;
        private String text;
        /**
         * Only included in answer-check responses, not when serving questions.
         * The service deliberately hides this field during normal lesson fetch.
         */
        private Boolean correct;
    }
}