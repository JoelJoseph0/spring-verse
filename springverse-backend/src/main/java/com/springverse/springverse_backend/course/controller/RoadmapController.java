package com.springverse.springverse_backend.course.controller;

import com.springverse.springverse_backend.course.dto.RoadmapResponse;
import com.springverse.springverse_backend.course.service.RoadmapService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/roadmap")
@RequiredArgsConstructor
public class RoadmapController {

    private final RoadmapService roadmapService;

    /**
     * Returns the full gamified roadmap.
     * Pass userId to personalize lock/unlock status and XP display.
     * GET /api/roadmap?userId=1
     */
    @GetMapping
    public RoadmapResponse getRoadmap(
            @RequestParam(required = false) Long userId
    ) {
        return roadmapService.getRoadmap(userId);
    }

}