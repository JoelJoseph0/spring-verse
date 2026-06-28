package com.springverse.springverse_backend.progress.dto;

import lombok.Builder;
import lombok.Data;

import java.util.Set;

@Data
@Builder
public class CourseProgressResponse {
    private Long courseId;
    private Long userId;
    private int totalLessons;
    private long completedLessons;
    private int progressPercent;
    private Set<Long> completedLessonIds;
}