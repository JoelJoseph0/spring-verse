package com.springverse.springverse_backend.course.dto;

import lombok.Data;

@Data
public class CourseRequest {
    private String title;
    private String description;
    private String thumbnail;
    private String level;
    private String track;
    private Integer requiredLevel;
    private Integer xpReward;
    private Integer orderNo;
}