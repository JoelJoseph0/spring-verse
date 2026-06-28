package com.springverse.springverse_backend.quest.entity;

import com.springverse.springverse_backend.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

/**
 * Tracks per-user per-day quest activity.
 * One row per user per day. Updated as events happen.
 */
@Entity
@Table(
        name = "daily_quest_logs",
        uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "quest_date"})
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DailyQuestLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(nullable = false)
    private LocalDate questDate;

    /** Number of lessons completed today */
    @Builder.Default
    private int lessonsCompleted = 0;

    /** Number of quizzes answered correctly today */
    @Builder.Default
    private int quizzesAced = 0;

    /** Number of AI tutor questions asked today */
    @Builder.Default
    private int aiQuestionsAsked = 0;

    /** Whether the speed challenge was completed today (lesson in < 5 min) */
    @Builder.Default
    private boolean speedChallengeCompleted = false;
}