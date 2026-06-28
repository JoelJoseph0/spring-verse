package com.springverse.springverse_backend.challenge.entity;

import com.springverse.springverse_backend.lesson.entity.Lesson;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

/**
 * Coding Challenge - Hands-on practice exercises
 */
@Entity
@Table(name = "coding_challenges")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CodingChallenge {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "lesson_id")
    private Lesson lesson;

    @Column(nullable = false)
    private String title;

    @Column(length = 1000)
    private String description;

    @Column(length = 2000)
    private String instructions;  // Step-by-step instructions

    @Column(length = 5000)
    private String starterCode;  // Initial code template

    @Column(length = 5000)
    private String solutionCode;  // Reference solution (not shown to user)

    @Column(length = 2000)
    private String hint;  // Hints for learners

    private String language;  // "java", "javascript", etc.

    private String difficulty;  // "EASY", "MEDIUM", "HARD"

    private Integer xpReward;  // XP earned for completing

    private Integer timeLimit;  // Optional time limit in minutes

    @ElementCollection
    @CollectionTable(name = "challenge_test_cases", joinColumns = @JoinColumn(name = "challenge_id"))
    @Builder.Default
    private List<TestCase> testCases = new ArrayList<>();

    @Embeddable
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TestCase {
        private String input;
        private String expectedOutput;
        private String description;
        private Boolean isHidden;  // Hidden test cases for validation
    }
}
