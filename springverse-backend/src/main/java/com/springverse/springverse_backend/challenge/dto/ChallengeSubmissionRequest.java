package com.springverse.springverse_backend.challenge.dto;

import lombok.Data;

@Data
public class ChallengeSubmissionRequest {
    private Long challengeId;
    private Long userId;
    private String code;
    private String language;
}
