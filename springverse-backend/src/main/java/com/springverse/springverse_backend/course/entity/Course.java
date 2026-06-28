package com.springverse.springverse_backend.course.entity;

import com.springverse.springverse_backend.section.entity.Section;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "courses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(length = 3000)
    private String description;

    private String thumbnail;

    /**
     * Difficulty: BEGINNER | INTERMEDIATE | ADVANCED
     */
    private String level;

    /**
     * Track: JAVA | SPRING_CORE | SPRING_BOOT | REST_JPA | SPRING_AI | AGENTIC_AI
     * Determines which platform-level (1–6) must be reached to unlock
     */
    private String track;

    /**
     * Minimum platform level required to access this course.
     * Level 1 = always unlocked.
     */
    @Builder.Default
    private Integer requiredLevel = 1;

    /**
     * XP awarded for completing this course
     */
    @Builder.Default
    private Integer xpReward = 500;

    /**
     * Display order on the roadmap / course list
     */
    @Builder.Default
    private Integer orderNo = 1;

    @Builder.Default
    @OneToMany(
            mappedBy = "course",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<Section> sections = new ArrayList<>();
}