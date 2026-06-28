package com.springverse.springverse_backend.section.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SectionResponse {
    private Long id;
    private String title;
    private String description;
    private Integer orderNo;
    private Integer lessonCount;
}