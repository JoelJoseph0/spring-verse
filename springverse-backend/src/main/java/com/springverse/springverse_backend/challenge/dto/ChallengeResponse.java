package com.springverse.springverse_backend.challenge.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class ChallengeResponse {
    private Long id;
    private String title;
    private String description;
    private String instructions;
    private String starterCode;
    private String hint;
    private String language;
    private String difficulty;
    private Integer xpReward;
    private Integer timeLimit;
    private List<TestCaseResponse> visibleTestCases;  // Only show non-hidden test cases

    @Data
    @Builder
    public static class TestCaseResponse {
        private String input;
        private String expectedOutput;
        private String description;
    }
}
