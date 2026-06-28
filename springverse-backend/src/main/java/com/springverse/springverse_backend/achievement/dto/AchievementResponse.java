package com.springverse.springverse_backend.achievement.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;
import java.util.Set;

@Data
@Builder
public class AchievementResponse {
    private Set<Integer> unlockedIds;
    private List<NewlyUnlocked> newlyUnlocked;

    @Data
    @Builder
    public static class NewlyUnlocked {
        private int id;
        private String title;
        private String icon;
        private int xpReward;
    }
}