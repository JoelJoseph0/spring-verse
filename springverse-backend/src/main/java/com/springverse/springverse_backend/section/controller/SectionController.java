package com.springverse.springverse_backend.section.controller;

import com.springverse.springverse_backend.section.dto.SectionRequest;
import com.springverse.springverse_backend.section.dto.SectionResponse;
import com.springverse.springverse_backend.section.service.SectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/courses/{courseId}/sections")
public class SectionController {

    private final SectionService sectionService;

    @PostMapping
    public SectionResponse createSection(
            @PathVariable Long courseId,
            @RequestBody SectionRequest request
    ) {
        return sectionService.createSection(courseId, request);
    }

    @GetMapping
    public List<SectionResponse> getSections(@PathVariable Long courseId) {
        return sectionService.getSectionsByCourse(courseId);
    }

    @PatchMapping("/{sectionId}")
    public SectionResponse updateSection(
            @PathVariable Long courseId,
            @PathVariable Long sectionId,
            @RequestBody SectionRequest request
    ) {
        return sectionService.updateSection(sectionId, request);
    }

    @DeleteMapping("/{sectionId}")
    public void deleteSection(
            @PathVariable Long courseId,
            @PathVariable Long sectionId
    ) {
        sectionService.deleteSection(sectionId);
    }
}