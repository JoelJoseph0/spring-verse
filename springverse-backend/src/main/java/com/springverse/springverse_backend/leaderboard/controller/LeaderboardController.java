package com.springverse.springverse_backend.leaderboard.controller;

import com.springverse.springverse_backend.leaderboard.dto.LeaderboardResponse;
import com.springverse.springverse_backend.leaderboard.service.LeaderboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/leaderboard")
@RequiredArgsConstructor
public class LeaderboardController {

    private final LeaderboardService leaderboardService;
    @GetMapping
    public LeaderboardResponse getLeaderboard(
            @RequestParam(required = false) Long userId,
            @RequestParam(defaultValue = "10") int limit
    ) {
        return leaderboardService.getLeaderboard(userId, limit);
    }
}