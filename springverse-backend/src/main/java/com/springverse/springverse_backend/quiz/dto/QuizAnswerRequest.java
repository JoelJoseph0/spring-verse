package com.springverse.springverse_backend.quiz.dto;

import lombok.Builder;
import lombok.Data;

@Data
public class QuizAnswerRequest {
    private Long quizId;
    private Long selectedOptionId;
    private Long userId;
}