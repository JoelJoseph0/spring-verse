package com.springverse.springverse_backend.quiz.controller;

import com.springverse.springverse_backend.achievement.service.AchievementService;
import com.springverse.springverse_backend.quest.service.DailyQuestService;
import com.springverse.springverse_backend.quiz.dto.*;
import com.springverse.springverse_backend.quiz.service.QuizService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/lessons/{lessonId}/quizzes")
public class QuizController {

    private final QuizService quizService;
    private final DailyQuestService dailyQuestService;
    private final AchievementService achievementService;

    @PostMapping
    public QuizResponse createQuiz(
            @PathVariable Long lessonId,
            @RequestBody QuizRequest request
    ) {
        return quizService.createQuiz(lessonId, request);
    }

    @GetMapping
    public List<QuizResponse> getQuizzes(@PathVariable Long lessonId) {
        return quizService.getQuizzesByLesson(lessonId);
    }

    @PostMapping("/answer")
    public QuizAnswerResult checkAnswer(
            @PathVariable Long lessonId,
            @RequestBody QuizAnswerRequest request
    ) {
        QuizAnswerResult result = quizService.checkAnswer(request);
        
        // Track daily quest progress if answer is correct
        if (result.isCorrect() && request.getUserId() != null) {
            dailyQuestService.onQuizAced(request.getUserId());
            // Check for achievement unlocks
            achievementService.checkAndUnlock(request.getUserId());
        }
        
        return result;
    }
}