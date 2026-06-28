package com.springverse.springverse_backend.challenge.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class ChallengeSubmissionResult {
    private boolean allTestsPassed;
    private int passedTests;
    private int totalTests;
    private Integer xpEarned;
    private List<TestResult> testResults;
    private String feedback;

    @Data
    @Builder
    public static class TestResult {
        private String input;
        private String expectedOutput;
        private String actualOutput;
        private boolean passed;
        private String description;
    }
}
