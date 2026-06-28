package com.springverse.springverse_backend.lesson.entity;

import com.springverse.springverse_backend.section.entity.Section;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "lessons")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Lesson {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    /**
     * Type: THEORY | CODE | QUIZ | CHALLENGE
     */
    private String type;

    @Column(columnDefinition = "TEXT")
    private String markdownContent;

    @Column(columnDefinition = "TEXT")
    private String exampleCode;

    /** The language for syntax highlighting: java, xml, yaml, json */
    private String codeLanguage;

    /** XP awarded when this lesson is completed */
    @Builder.Default
    private Integer xpReward = 50;

    private Integer orderNo;

    @Column(nullable = false, columnDefinition = "boolean default false")
    @Builder.Default
    private Boolean isFree = false;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "section_id")
    private Section section;
}