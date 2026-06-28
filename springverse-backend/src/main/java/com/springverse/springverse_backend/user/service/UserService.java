package com.springverse.springverse_backend.user.service;

import com.springverse.springverse_backend.user.dto.DailyLoginResponse;
import com.springverse.springverse_backend.user.dto.UserRequest;
import com.springverse.springverse_backend.user.dto.UserResponse;
import com.springverse.springverse_backend.user.entity.User;
import com.springverse.springverse_backend.user.entity.XpLevelConfig;
import com.springverse.springverse_backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public UserResponse registerOrGet(UserRequest request) {
        if (request.getUsername() == null || request.getUsername().trim().isEmpty()) {
            throw new IllegalStateException("Username is required");
        }

        String username = request.getUsername().trim();

        return userRepository.findByUsername(username)
                .map(this::mapToResponse)
                .orElseGet(() -> {
                    User user = User.builder()
                            .username(username)
                            .displayName(
                                    request.getDisplayName() != null && !request.getDisplayName().isBlank()
                                            ? request.getDisplayName()
                                            : username
                            )
                            .avatarUrl(request.getAvatarUrl())
                            .totalXp(0)
                            .streakDays(0)
                            .currentLevel(1)
                            .build();

                    return mapToResponse(userRepository.save(user));
                });
    }

    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found: " + id));

        return mapToResponse(user);
    }

    public UserResponse getUserByUsername(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found: " + username));

        return mapToResponse(user);
    }

    public UserResponse addXp(Long userId, int xpAmount) {
        if (xpAmount <= 0) {
            throw new IllegalStateException("XP amount must be greater than 0");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found: " + userId));

        int newXp = user.getTotalXp() + xpAmount;

        user.setTotalXp(newXp);
        user.setCurrentLevel(XpLevelConfig.getLevelForXp(newXp));

        return mapToResponse(userRepository.save(user));
    }

    public UserResponse incrementStreak(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found: " + userId));

        user.setStreakDays(user.getStreakDays() + 1);

        return mapToResponse(userRepository.save(user));
    }

    public DailyLoginResponse handleDailyLogin(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found: " + userId));

        LocalDate today = LocalDate.now();
        LocalDate lastLogin = user.getLastLoginDate();
        
        boolean firstLoginToday = false;
        boolean streakIncreased = false;
        int dailyLoginXp = 0;

        // Check if this is the first login today
        if (lastLogin == null || !lastLogin.equals(today)) {
            firstLoginToday = true;
            
            // Update last login date
            user.setLastLoginDate(today);
            
            // Handle streak logic
            if (lastLogin == null) {
                // First ever login
                user.setStreakDays(1);
                streakIncreased = true;
            } else {
                LocalDate yesterday = today.minusDays(1);
                if (lastLogin.equals(yesterday)) {
                    // Consecutive day - increase streak
                    user.setStreakDays(user.getStreakDays() + 1);
                    streakIncreased = true;
                } else if (lastLogin.isBefore(yesterday)) {
                    // Streak broken - reset to 1
                    user.setStreakDays(1);
                }
            }
            
            // Award daily login XP (increases with streak)
            int streakBonus = Math.min(user.getStreakDays(), 30); // Cap at 30 days
            dailyLoginXp = 10 + streakBonus;
            user.setTotalXp(user.getTotalXp() + dailyLoginXp);
            user.setCurrentLevel(XpLevelConfig.getLevelForXp(user.getTotalXp()));
            
            userRepository.save(user);
        }

        return DailyLoginResponse.builder()
                .user(mapToResponse(user))
                .firstLoginToday(firstLoginToday)
                .streakIncreased(streakIncreased)
                .streakDays(user.getStreakDays())
                .dailyLoginXp(dailyLoginXp)
                .build();
    }

    public UserResponse updateUser(Long id, UserRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found: " + id));

        if (request.getDisplayName() != null) {
            user.setDisplayName(request.getDisplayName());
        }

        if (request.getAvatarUrl() != null) {
            user.setAvatarUrl(request.getAvatarUrl());
        }

        return mapToResponse(userRepository.save(user));
    }

    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new RuntimeException("User not found: " + id);
        }

        userRepository.deleteById(id);
    }

    public UserResponse mapToResponse(User user) {
        int xp = user.getTotalXp() != null ? user.getTotalXp() : 0;
        int level = user.getCurrentLevel() != null
                ? user.getCurrentLevel()
                : XpLevelConfig.getLevelForXp(xp);

        return UserResponse.builder()
                .id(user.getId())
                .username(user.getUsername())
                .displayName(user.getDisplayName())
                .avatarUrl(user.getAvatarUrl())
                .totalXp(xp)
                .streakDays(user.getStreakDays() != null ? user.getStreakDays() : 0)
                .currentLevel(level)
                .currentLevelTitle(XpLevelConfig.getTitleForLevel(level))
                .xpToNextLevel(XpLevelConfig.getXpToNextLevel(xp, level))
                .progressPercent(XpLevelConfig.getProgressPercent(xp, level))
                .build();
    }
}