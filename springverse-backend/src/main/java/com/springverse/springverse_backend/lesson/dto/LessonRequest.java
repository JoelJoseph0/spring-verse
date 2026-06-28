package com.springverse.springverse_backend.lesson.dto;

import lombok.Data;

@Data
public class LessonRequest {
    private String title;
    private String type;
    private String markdownContent;
    private String exampleCode;
    private String codeLanguage;
    private Integer xpReward;
    private Integer orderNo;
    private Boolean isFree;
}