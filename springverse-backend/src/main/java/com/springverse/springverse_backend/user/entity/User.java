package com.springverse.springverse_backend.user.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    private String displayName;

    private String avatarUrl;

    @Builder.Default
    private Integer totalXp = 0;

    @Builder.Default
    private Integer streakDays = 0;

    private LocalDate lastLoginDate;

    @Builder.Default
    private Integer totalQuizzesCompleted = 0;

    @Builder.Default
    private Integer perfectQuizStreak = 0;

    @Builder.Default
    private Integer aiQuestionsAsked = 0;

    @Builder.Default
    private Integer speedChallengesCompleted = 0;

    @Builder.Default
    private Integer coursesCompleted = 0;

    // Current level (1 = beginner, unlocks more content)
    @Builder.Default
    private Integer currentLevel = 1;
}