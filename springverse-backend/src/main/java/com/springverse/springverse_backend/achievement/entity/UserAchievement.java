package com.springverse.springverse_backend.achievement.entity;

import com.springverse.springverse_backend.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * Records which achievements a user has unlocked.
 */
@Entity
@Table(
        name = "user_achievements",
        uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "achievement_id"})
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserAchievement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    /** Matches the id field in the frontend achievements.js array */
    @Column(nullable = false)
    private Integer achievementId;

    @Builder.Default
    private LocalDateTime unlockedAt = LocalDateTime.now();
}