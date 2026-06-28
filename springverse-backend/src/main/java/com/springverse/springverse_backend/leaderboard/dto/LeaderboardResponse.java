package com.springverse.springverse_backend.leaderboard.dto;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class LeaderboardResponse {
    private List<LeaderboardEntry> entries;
    private int currentUserRank;
    private int totalUsers;
}