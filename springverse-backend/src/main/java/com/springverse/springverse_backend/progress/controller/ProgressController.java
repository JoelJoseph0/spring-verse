package com.springverse.springverse_backend.progress.controller;

import com.springverse.springverse_backend.progress.dto.CourseProgressResponse;
import com.springverse.springverse_backend.progress.service.ProgressService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Set;

@RestController
@RequestMapping("/api/progress")
@RequiredArgsConstructor
public class ProgressController {

    private final ProgressService progressService;

    /**
     * Mark a lesson as completed for a user. Idempotent.
     * POST /api/progress/users/{userId}/lessons/{lessonId}/complete
     */
    @PostMapping("/users/{userId}/lessons/{lessonId}/complete")
    public void completeLesson(
            @PathVariable Long userId,
            @PathVariable Long lessonId
    ) {
        progressService.completeLesson(userId, lessonId);
    }

    /**
     * Get course-level progress for a user.
     * GET /api/progress/users/{userId}/courses/{courseId}
     */
    @GetMapping("/users/{userId}/courses/{courseId}")
    public CourseProgressResponse getCourseProgress(
            @PathVariable Long userId,
            @PathVariable Long courseId
    ) {
        return progressService.getCourseProgress(userId, courseId);
    }

    /**
     * Get all completed lesson IDs for a user (handy for sidebar state).
     * GET /api/progress/users/{userId}/completed-lessons
     */
    @GetMapping("/users/{userId}/completed-lessons")
    public Set<Long> getCompletedLessons(@PathVariable Long userId) {
        return progressService.getCompletedLessonIds(userId);
    }
}