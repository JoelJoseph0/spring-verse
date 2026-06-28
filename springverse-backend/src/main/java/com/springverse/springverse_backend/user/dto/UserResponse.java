package com.springverse.springverse_backend.user.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserResponse {
    private Long id;
    private String username;
    private String displayName;
    private String avatarUrl;
    private Integer totalXp;
    private Integer streakDays;
    private Integer currentLevel;
    private String currentLevelTitle;
    private Integer xpToNextLevel;
    private Integer progressPercent;
}