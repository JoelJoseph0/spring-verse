package com.springverse.springverse_backend.achievement.service;

import com.springverse.springverse_backend.achievement.dto.AchievementResponse;
import com.springverse.springverse_backend.achievement.entity.UserAchievement;
import com.springverse.springverse_backend.achievement.repository.UserAchievementRepository;
import com.springverse.springverse_backend.progress.repository.UserLessonProgressRepository;
import com.springverse.springverse_backend.user.entity.User;
import com.springverse.springverse_backend.user.entity.XpLevelConfig;
import com.springverse.springverse_backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class AchievementService {

    private final UserAchievementRepository achievementRepository;
    private final UserRepository userRepository;
    private final UserLessonProgressRepository progressRepository;

    /**
     * Returns all unlocked achievement IDs for a user.
     */
    public AchievementResponse getUserAchievements(Long userId) {
        return AchievementResponse.builder()
                .unlockedIds(achievementRepository.findUnlockedIdsByUserId(userId))
                .newlyUnlocked(List.of())
                .build();
    }

    /**
     * Called after lesson/quiz completion to check and unlock any new achievements.
     * Returns list of newly unlocked achievements so the frontend can show a toast.
     */
    @Transactional
    public AchievementResponse checkAndUnlock(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found: " + userId));

        Set<Integer> alreadyUnlocked = achievementRepository.findUnlockedIdsByUserId(userId);
        List<AchievementResponse.NewlyUnlocked> newlyUnlocked = new ArrayList<>();

        long totalLessonsCompleted = progressRepository.findByUserId(userId).size();
        int level = user.getCurrentLevel() != null ? user.getCurrentLevel() : 1;
        int streak = user.getStreakDays() != null ? user.getStreakDays() : 0;

        // ID 1: First Step — complete first lesson
        tryUnlock(1, "First Step", "🏁", 50,
                totalLessonsCompleted >= 1, userId, alreadyUnlocked, newlyUnlocked);

        // ID 2: Java Rookie — complete 5 lessons
        tryUnlock(2, "Java Rookie", "☕", 100,
                totalLessonsCompleted >= 5, userId, alreadyUnlocked, newlyUnlocked);

        // ID 3: Quiz Starter — answer first quiz correctly (tracked separately in user stats)
        // This will be unlocked from quiz controller when first correct answer is given

        // ID 4: Spring Initiate — reach Level 2
        tryUnlock(4, "Spring Initiate", "🌱", 150,
                level >= 2, userId, alreadyUnlocked, newlyUnlocked);

        // ID 5: Boot Craftsman — reach Level 3
        tryUnlock(5, "Boot Craftsman", "🚀", 200,
                level >= 3, userId, alreadyUnlocked, newlyUnlocked);

        // ID 6: Data Explorer — reach Level 4
        tryUnlock(6, "Data Explorer", "🗄️", 250,
                level >= 4, userId, alreadyUnlocked, newlyUnlocked);

        // ID 7: AI Explorer — reach Level 5
        tryUnlock(7, "AI Explorer", "🤖", 300,
                level >= 5, userId, alreadyUnlocked, newlyUnlocked);

        // ID 8: Agent Builder — reach Level 6
        tryUnlock(8, "Agent Builder", "🧠", 350,
                level >= 6, userId, alreadyUnlocked, newlyUnlocked);

        // ID 9: Consistent Learner — 3-day streak
        tryUnlock(9, "Consistent Learner", "🔥", 60,
                streak >= 3, userId, alreadyUnlocked, newlyUnlocked);

        // ID 10: Focused Mind — 7-day streak
        tryUnlock(10, "Focused Mind", "⚡", 120,
                streak >= 7, userId, alreadyUnlocked, newlyUnlocked);

        // ID 11: Quiz Master — answer 10 quizzes correctly (need to add counter)
        // Will be implemented with quiz tracking

        // ID 12: Marathon Learner — complete 20 lessons
        tryUnlock(12, "Marathon Learner", "🏃", 250,
                totalLessonsCompleted >= 20, userId, alreadyUnlocked, newlyUnlocked);

        // ID 13: Quest Hunter — complete all daily quests 5 times (need quest completion tracking)
        // Will be implemented with quest tracking system

        // ID 14: Speed Demon — complete 5 speed challenges (need speed challenge counter)
        // Will be implemented with speed challenge tracking

        // ID 15: AI Enthusiast — ask AI Tutor 20 questions (need AI question counter)
        // Will be implemented with AI tutor tracking

        // ID 16: Dedication — 14-day streak
        tryUnlock(16, "Dedication", "💪", 300,
                streak >= 14, userId, alreadyUnlocked, newlyUnlocked);

        // ID 17: Course Conqueror — complete first full course (need course completion tracking)
        // Will be implemented with course completion system

        // ID 18: Knowledge Seeker — complete 50 lessons
        tryUnlock(18, "Knowledge Seeker", "📚", 400,
                totalLessonsCompleted >= 50, userId, alreadyUnlocked, newlyUnlocked);

        // ID 19: Unstoppable — 30-day streak
        tryUnlock(19, "Unstoppable", "🔥", 500,
                streak >= 30, userId, alreadyUnlocked, newlyUnlocked);

        // ID 20: Perfectionist — score 100% on 10 quizzes in a row (need perfect quiz streak counter)
        // Will be implemented with quiz streak tracking

        // Award XP for each newly unlocked achievement
        if (!newlyUnlocked.isEmpty()) {
            int bonusXp = newlyUnlocked.stream().mapToInt(AchievementResponse.NewlyUnlocked::getXpReward).sum();
            int newTotalXp = (user.getTotalXp() != null ? user.getTotalXp() : 0) + bonusXp;
            user.setTotalXp(newTotalXp);
            user.setCurrentLevel(XpLevelConfig.getLevelForXp(newTotalXp));
            userRepository.save(user);
        }

        return AchievementResponse.builder()
                .unlockedIds(achievementRepository.findUnlockedIdsByUserId(userId))
                .newlyUnlocked(newlyUnlocked)
                .build();
    }

    private void tryUnlock(int id, String title, String icon, int xpReward,
                           boolean condition, Long userId,
                           Set<Integer> alreadyUnlocked,
                           List<AchievementResponse.NewlyUnlocked> newlyUnlocked) {
        if (condition && !alreadyUnlocked.contains(id)) {
            achievementRepository.save(
                    UserAchievement.builder()
                            .user(userRepository.getReferenceById(userId))
                            .achievementId(id)
                            .build()
            );
            alreadyUnlocked.add(id);
            newlyUnlocked.add(AchievementResponse.NewlyUnlocked.builder()
                    .id(id).title(title).icon(icon).xpReward(xpReward).build());
        }
    }
}