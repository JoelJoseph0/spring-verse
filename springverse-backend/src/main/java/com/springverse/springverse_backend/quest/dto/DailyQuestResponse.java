package com.springverse.springverse_backend.quest.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class DailyQuestResponse {
    private List<QuestItem> quests;
    private int completedCount;
    private int totalCount;
    private String resetsAt; // "HH:mm" time string

    @Data
    @Builder
    public static class QuestItem {
        private String id;
        private String icon;
        private String title;
        private String description;
        private int progress;
        private int target;
        private int xpReward;
        private boolean completed;
    }
}