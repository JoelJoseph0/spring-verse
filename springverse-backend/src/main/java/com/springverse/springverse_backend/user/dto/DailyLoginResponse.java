package com.springverse.springverse_backend.user.dto;

import com.springverse.springverse_backend.achievement.dto.AchievementResponse;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DailyLoginResponse {
    private UserResponse user;
    private boolean firstLoginToday;
    private boolean streakIncreased;
    private int streakDays;
    private int dailyLoginXp;
    private AchievementResponse achievements;
}
