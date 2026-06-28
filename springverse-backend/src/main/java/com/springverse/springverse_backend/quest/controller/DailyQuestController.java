package com.springverse.springverse_backend.quest.controller;

import com.springverse.springverse_backend.quest.dto.DailyQuestResponse;
import com.springverse.springverse_backend.quest.service.DailyQuestService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/quests")
@RequiredArgsConstructor
public class DailyQuestController {

    private final DailyQuestService dailyQuestService;

    /**
     * GET /api/quests/daily/{userId}
     * Returns today's quest progress for the given user.
     */
    @GetMapping("/daily/{userId}")
    public DailyQuestResponse getDailyQuests(@PathVariable Long userId) {
        return dailyQuestService.getDailyQuests(userId);
    }

    /**
     * POST /api/quests/daily/{userId}/ai-question
     * Call this whenever the user sends a message to the AI tutor.
     */
    @PostMapping("/daily/{userId}/ai-question")
    public void recordAiQuestion(@PathVariable Long userId) {
        dailyQuestService.onAiQuestionAsked(userId);
    }

    /**
     * POST /api/quests/daily/{userId}/speed-challenge
     * Call this when a lesson is completed in under 5 minutes.
     */
    @PostMapping("/daily/{userId}/speed-challenge")
    public void recordSpeedChallenge(@PathVariable Long userId) {
        dailyQuestService.onSpeedChallengeCompleted(userId);
    }
}