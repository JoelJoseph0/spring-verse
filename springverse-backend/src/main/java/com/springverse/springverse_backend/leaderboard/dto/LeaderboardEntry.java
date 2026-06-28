package com.springverse.springverse_backend.leaderboard.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class LeaderboardEntry {
    private int rank;
    private Long userId;
    private String username;
    private String displayName;
    private String avatarUrl;
    private int totalXp;
    private int currentLevel;
    private String currentLevelTitle;
    private int streakDays;
    private boolean isCurrentUser;
}