package com.springverse.springverse_backend.quiz.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class QuizAnswerResult {
    private boolean correct;
    private Long correctOptionId;
    private String explanation;
    private int xpEarned;
    private int newTotalXp;
}