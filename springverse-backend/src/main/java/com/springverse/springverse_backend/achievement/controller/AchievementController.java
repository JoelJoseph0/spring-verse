package com.springverse.springverse_backend.achievement.controller;

import com.springverse.springverse_backend.achievement.dto.AchievementResponse;
import com.springverse.springverse_backend.achievement.service.AchievementService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/achievements")
@RequiredArgsConstructor
public class AchievementController {

    private final AchievementService achievementService;

    /**
     * GET /api/achievements/{userId}
     * Returns all unlocked achievement IDs for the user.
     */
    @GetMapping("/{userId}")
    public AchievementResponse getUserAchievements(@PathVariable Long userId) {
        return achievementService.getUserAchievements(userId);
    }

    /**
     * POST /api/achievements/check/{userId}
     * Checks and unlocks any newly earned achievements.
     * Call this after lesson completion or quiz submission.
     */
    @PostMapping("/check/{userId}")
    public AchievementResponse checkAndUnlock(@PathVariable Long userId) {
        return achievementService.checkAndUnlock(userId);
    }
}