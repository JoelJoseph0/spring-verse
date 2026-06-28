package com.springverse.springverse_backend.quest.service;

import com.springverse.springverse_backend.quest.dto.DailyQuestResponse;
import com.springverse.springverse_backend.quest.entity.DailyQuestLog;
import com.springverse.springverse_backend.quest.repository.DailyQuestLogRepository;
import com.springverse.springverse_backend.user.entity.User;
import com.springverse.springverse_backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DailyQuestService {

    private final DailyQuestLogRepository questLogRepository;
    private final UserRepository userRepository;

    /** Get or create today's quest log, then return the quest status. */
    public DailyQuestResponse getDailyQuests(Long userId) {
        DailyQuestLog log = getOrCreateTodayLog(userId);
        return buildResponse(log);
    }

    /** Called when a lesson is completed — increments lessonsCompleted. */
    @Transactional
    public void onLessonCompleted(Long userId) {
        DailyQuestLog log = getOrCreateTodayLog(userId);
        log.setLessonsCompleted(log.getLessonsCompleted() + 1);
        questLogRepository.save(log);
    }

    /** Called when a quiz answer is correct — increments quizzesAced. */
    @Transactional
    public void onQuizAced(Long userId) {
        DailyQuestLog log = getOrCreateTodayLog(userId);
        log.setQuizzesAced(log.getQuizzesAced() + 1);
        questLogRepository.save(log);
    }

    /** Called when user sends a message to AI tutor. */
    @Transactional
    public void onAiQuestionAsked(Long userId) {
        DailyQuestLog log = getOrCreateTodayLog(userId);
        log.setAiQuestionsAsked(log.getAiQuestionsAsked() + 1);
        questLogRepository.save(log);
    }

    /** Called when a lesson is completed in under 5 minutes. */
    @Transactional
    public void onSpeedChallengeCompleted(Long userId) {
        DailyQuestLog log = getOrCreateTodayLog(userId);
        log.setSpeedChallengeCompleted(true);
        questLogRepository.save(log);
    }

    private DailyQuestLog getOrCreateTodayLog(Long userId) {
        LocalDate today = LocalDate.now();
        return questLogRepository.findByUserIdAndQuestDate(userId, today)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new RuntimeException("User not found: " + userId));
                    DailyQuestLog newLog = DailyQuestLog.builder()
                            .user(user)
                            .questDate(today)
                            .build();
                    return questLogRepository.save(newLog);
                });
    }

    private DailyQuestResponse buildResponse(DailyQuestLog log) {
        var lesson = DailyQuestResponse.QuestItem.builder()
                .id("lesson")
                .icon("📘")
                .title("Complete 1 Lesson")
                .description("Finish one lesson to keep your learning momentum.")
                .progress(Math.min(log.getLessonsCompleted(), 1))
                .target(1)
                .xpReward(50)
                .completed(log.getLessonsCompleted() >= 1)
                .build();

        var quiz = DailyQuestResponse.QuestItem.builder()
                .id("quiz")
                .icon("🧠")
                .title("Ace 2 Quizzes")
                .description("Answer two quiz questions correctly.")
                .progress(Math.min(log.getQuizzesAced(), 2))
                .target(2)
                .xpReward(25)
                .completed(log.getQuizzesAced() >= 2)
                .build();

        var ai = DailyQuestResponse.QuestItem.builder()
                .id("ai")
                .icon("🤖")
                .title("Ask the AI Tutor")
                .description("Ask VerseBot one question today.")
                .progress(Math.min(log.getAiQuestionsAsked(), 1))
                .target(1)
                .xpReward(10)
                .completed(log.getAiQuestionsAsked() >= 1)
                .build();

        var speed = DailyQuestResponse.QuestItem.builder()
                .id("speed")
                .icon("⚡")
                .title("Speed Challenge")
                .description("Complete a lesson in under 5 minutes.")
                .progress(log.isSpeedChallengeCompleted() ? 1 : 0)
                .target(1)
                .xpReward(50)
                .completed(log.isSpeedChallengeCompleted())
                .build();

        List<DailyQuestResponse.QuestItem> quests = List.of(lesson, quiz, ai, speed);
        long completedCount = quests.stream().filter(DailyQuestResponse.QuestItem::isCompleted).count();

        // Calculate time until midnight (quest reset time)
        LocalTime now = LocalTime.now();
        int hoursLeft = 23 - now.getHour();
        int minsLeft = 59 - now.getMinute();
        String resetsAt = hoursLeft + "h " + minsLeft + "m";

        return DailyQuestResponse.builder()
                .quests(quests)
                .completedCount((int) completedCount)
                .totalCount(quests.size())
                .resetsAt(resetsAt)
                .build();
    }
}