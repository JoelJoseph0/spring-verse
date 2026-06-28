package com.springverse.springverse_backend.leaderboard.service;

import com.springverse.springverse_backend.leaderboard.dto.LeaderboardEntry;
import com.springverse.springverse_backend.leaderboard.dto.LeaderboardResponse;
import com.springverse.springverse_backend.user.entity.User;
import com.springverse.springverse_backend.user.entity.XpLevelConfig;
import com.springverse.springverse_backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

@Service
@RequiredArgsConstructor
public class LeaderboardService {

    private final UserRepository userRepository;

    public LeaderboardResponse getLeaderboard(Long currentUserId, int limit) {
        // Fetch all users sorted by XP descending
        List<User> allUsers = userRepository.findAll()
                .stream()
                .sorted((a, b) -> Integer.compare(
                        b.getTotalXp() != null ? b.getTotalXp() : 0,
                        a.getTotalXp() != null ? a.getTotalXp() : 0))
                .toList();

        AtomicInteger rankCounter = new AtomicInteger(1);
        int currentUserRank = 1;

        // Find current user rank
        for (int i = 0; i < allUsers.size(); i++) {
            if (allUsers.get(i).getId().equals(currentUserId)) {
                currentUserRank = i + 1;
                break;
            }
        }

        final int finalCurrentUserRank = currentUserRank;

        List<LeaderboardEntry> entries = allUsers.stream()
                .limit(limit)
                .map(user -> {
                    int xp = user.getTotalXp() != null ? user.getTotalXp() : 0;
                    int level = user.getCurrentLevel() != null ? user.getCurrentLevel() : 1;
                    return LeaderboardEntry.builder()
                            .rank(rankCounter.getAndIncrement())
                            .userId(user.getId())
                            .username(user.getUsername())
                            .displayName(user.getDisplayName() != null ? user.getDisplayName() : user.getUsername())
                            .avatarUrl(user.getAvatarUrl())
                            .totalXp(xp)
                            .currentLevel(level)
                            .currentLevelTitle(XpLevelConfig.getTitleForLevel(level))
                            .streakDays(user.getStreakDays() != null ? user.getStreakDays() : 0)
                            .isCurrentUser(user.getId().equals(currentUserId))
                            .build();
                })
                .toList();

        return LeaderboardResponse.builder()
                .entries(entries)
                .currentUserRank(finalCurrentUserRank)
                .totalUsers(allUsers.size())
                .build();
    }
}