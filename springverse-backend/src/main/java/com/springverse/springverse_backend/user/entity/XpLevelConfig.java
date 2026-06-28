package com.springverse.springverse_backend.user.entity;


public class XpLevelConfig {

    public static final int[] XP_THRESHOLDS = {
            0,      // Level 1 - Java Basics
            500,    // Level 2 - Spring Core
            1200,   // Level 3 - Spring Boot
            2200,   // Level 4 - REST & JPA
            3500,   // Level 5 - Spring AI
            5500    // Level 6 - Agentic AI (max)
    };

    public static final String[] LEVEL_TITLES = {
            "Java Apprentice",
            "Spring Initiate",
            "Boot Craftsman",
            "REST Artisan",
            "AI Pioneer",
            "Agentic Master"
    };

    public static int getLevelForXp(int xp) {
        int level = 1;
        for (int i = 0; i < XP_THRESHOLDS.length; i++) {
            if (xp >= XP_THRESHOLDS[i]) {
                level = i + 1;
            }
        }
        return Math.min(level, 6);
    }

    public static String getTitleForLevel(int level) {
        int idx = Math.max(0, Math.min(level - 1, LEVEL_TITLES.length - 1));
        return LEVEL_TITLES[idx];
    }

    public static int getXpToNextLevel(int xp, int level) {
        if (level >= 6) return 0;
        return XP_THRESHOLDS[level] - xp;
    }

    public static int getProgressPercent(int xp, int level) {
        if (level >= 6) return 100;
        int levelStart = XP_THRESHOLDS[level - 1];
        int levelEnd = XP_THRESHOLDS[level];
        int range = levelEnd - levelStart;
        int earned = xp - levelStart;
        return (int) Math.min(100, Math.max(0, (earned * 100.0) / range));
    }
}