package com.springverse.springverse_backend.lesson.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class LessonResponse {

    private Long id;

    private String title;

    private String type;

    private String markdownContent;

    private String exampleCode;

    private String codeLanguage;

    private Integer xpReward;

    private Integer orderNo;

    private Boolean isFree;

    private Long sectionId;

    /**
     * True if user already completed this lesson.
     * Currently defaulted as false from LessonService.
     */
    private boolean completed;
}