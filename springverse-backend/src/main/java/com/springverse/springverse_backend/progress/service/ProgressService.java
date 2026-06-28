// ============================================================
// REPLACE: src/main/java/com/springverse/springverse_backend/progress/service/ProgressService.java
// ============================================================
package com.springverse.springverse_backend.progress.service;

import com.springverse.springverse_backend.achievement.service.AchievementService;
import com.springverse.springverse_backend.course.entity.Course;
import com.springverse.springverse_backend.course.repository.CourseRepository;
import com.springverse.springverse_backend.lesson.entity.Lesson;
import com.springverse.springverse_backend.lesson.repository.LessonRepository;
import com.springverse.springverse_backend.progress.dto.CourseProgressResponse;
import com.springverse.springverse_backend.progress.entity.UserLessonProgress;
import com.springverse.springverse_backend.progress.repository.UserLessonProgressRepository;
import com.springverse.springverse_backend.quest.service.DailyQuestService;
import com.springverse.springverse_backend.user.entity.User;
import com.springverse.springverse_backend.user.entity.XpLevelConfig;
import com.springverse.springverse_backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;

@Service
@RequiredArgsConstructor
public class ProgressService {

    private final UserLessonProgressRepository progressRepository;
    private final LessonRepository lessonRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final DailyQuestService dailyQuestService;       // NEW
    private final AchievementService achievementService;     // NEW

    @Transactional
    public UserLessonProgress completeLesson(Long userId, Long lessonId) {
        if (progressRepository.existsByUserIdAndLessonId(userId, lessonId)) {
            return progressRepository.findByUserIdAndLessonId(userId, lessonId).get();
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found: " + userId));
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found: " + lessonId));

        int xp = lesson.getXpReward() != null ? lesson.getXpReward() : 50;
        int newXp = user.getTotalXp() + xp;
        user.setTotalXp(newXp);
        user.setCurrentLevel(XpLevelConfig.getLevelForXp(newXp));
        userRepository.save(user);

        UserLessonProgress saved = progressRepository.save(
                UserLessonProgress.builder()
                        .user(user)
                        .lesson(lesson)
                        .xpEarned(xp)
                        .build()
        );

        // Hook: update daily quest log
        dailyQuestService.onLessonCompleted(userId);

        // Hook: check achievements
        achievementService.checkAndUnlock(userId);

        return saved;
    }

    public CourseProgressResponse getCourseProgress(Long userId, Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found: " + courseId));

        int totalLessons = course.getSections()
                .stream()
                .mapToInt(s -> s.getLessons().size())
                .sum();

        long completed = progressRepository.countCompletedLessonsInCourse(userId, courseId);
        Set<Long> completedIds = progressRepository.findCompletedLessonIdsByUserId(userId);

        int percent = totalLessons == 0 ? 0
                : (int) Math.round((completed * 100.0) / totalLessons);

        return CourseProgressResponse.builder()
                .courseId(courseId)
                .userId(userId)
                .totalLessons(totalLessons)
                .completedLessons(completed)
                .progressPercent(percent)
                .completedLessonIds(completedIds)
                .build();
    }

    public Set<Long> getCompletedLessonIds(Long userId) {
        return progressRepository.findCompletedLessonIdsByUserId(userId);
    }
}