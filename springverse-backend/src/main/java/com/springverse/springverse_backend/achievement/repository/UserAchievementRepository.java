package com.springverse.springverse_backend.achievement.repository;

import com.springverse.springverse_backend.achievement.entity.UserAchievement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Set;

public interface UserAchievementRepository extends JpaRepository<UserAchievement, Long> {

    List<UserAchievement> findByUserId(Long userId);

    boolean existsByUserIdAndAchievementId(Long userId, Integer achievementId);

    @Query("SELECT ua.achievementId FROM UserAchievement ua WHERE ua.user.id = :userId")
    Set<Integer> findUnlockedIdsByUserId(Long userId);
}