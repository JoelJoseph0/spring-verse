package com.springverse.springverse_backend.course.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class RoadmapResponse {
    private int userLevel;
    private String userLevelTitle;
    private int userXp;
    private int xpToNextLevel;
    private int progressPercent;
    private List<RoadmapTrack> tracks;

    @Data
    @Builder
    public static class RoadmapTrack {
        private String track;
        private String trackTitle;
        private String trackIcon;
        private int requiredLevel;
        private boolean unlocked;
        private List<CourseResponse> courses;
    }
}   