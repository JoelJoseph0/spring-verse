package com.springverse.springverse_backend.section.dto;

import lombok.Data;

@Data
public class SectionRequest {
    private String title;
    private String description;
    private Integer orderNo;
}