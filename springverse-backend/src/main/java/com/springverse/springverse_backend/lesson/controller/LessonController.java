package com.springverse.springverse_backend.lesson.controller;

import com.springverse.springverse_backend.lesson.dto.LessonRequest;
import com.springverse.springverse_backend.lesson.dto.LessonResponse;
import com.springverse.springverse_backend.lesson.service.LessonService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/sections/{sectionId}/lessons")
public class LessonController {

    private final LessonService lessonService;

    @PostMapping
    public LessonResponse createLesson(
            @PathVariable Long sectionId,
            @RequestBody LessonRequest request
    ) {
        return lessonService.createLesson(sectionId, request);
    }

    @GetMapping
    public List<LessonResponse> getLessons(@PathVariable Long sectionId) {
        return lessonService.getLessons(sectionId);
    }

    @GetMapping("/{lessonId}")
    public LessonResponse getLessonById(
            @PathVariable Long sectionId,
            @PathVariable Long lessonId
    ) {
        return lessonService.getLessonById(lessonId);
    }

    @PatchMapping("/{lessonId}")
    public LessonResponse updateLesson(
            @PathVariable Long sectionId,
            @PathVariable Long lessonId,
            @RequestBody LessonRequest request
    ) {
        return lessonService.updateLesson(lessonId, request);
    }

    @DeleteMapping("/{lessonId}")
    public void deleteLesson(
            @PathVariable Long sectionId,
            @PathVariable Long lessonId
    ) {
        lessonService.deleteLesson(lessonId);
    }
}