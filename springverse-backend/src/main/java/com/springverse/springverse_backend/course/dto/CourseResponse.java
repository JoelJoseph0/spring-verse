package com.springverse.springverse_backend.course.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CourseResponse {
    private Long id;
    private String title;
    private String description;
    private String thumbnail;
    private String level;
    private String track;
    private Integer requiredLevel;
    private Integer xpReward;
    private Integer orderNo;
    private Integer sectionCount;
    private Integer lessonCount;

    /** Set dynamically based on requesting user's level */
    private boolean locked;
}