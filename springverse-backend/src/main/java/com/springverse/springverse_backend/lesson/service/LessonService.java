package com.springverse.springverse_backend.lesson.service;

import com.springverse.springverse_backend.lesson.dto.LessonRequest;
import com.springverse.springverse_backend.lesson.dto.LessonResponse;
import com.springverse.springverse_backend.lesson.entity.Lesson;
import com.springverse.springverse_backend.lesson.repository.LessonRepository;
import com.springverse.springverse_backend.section.entity.Section;
import com.springverse.springverse_backend.section.repository.SectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LessonService {

    private final LessonRepository lessonRepository;
    private final SectionRepository sectionRepository;

    public LessonResponse createLesson(Long sectionId, LessonRequest request) {
        Section section = sectionRepository.findById(sectionId)
                .orElseThrow(() -> new RuntimeException("Section not found: " + sectionId));

        Lesson lesson = Lesson.builder()
                .title(request.getTitle())
                .type(request.getType() != null ? request.getType() : "THEORY")
                .markdownContent(request.getMarkdownContent())
                .exampleCode(request.getExampleCode())
                .codeLanguage(request.getCodeLanguage() != null ? request.getCodeLanguage() : "java")
                .xpReward(request.getXpReward() != null ? request.getXpReward() : 50)
                .orderNo(request.getOrderNo())
                .isFree(request.getIsFree() != null && request.getIsFree())
                .section(section)
                .build();

        return mapToResponse(lessonRepository.save(lesson));
    }

    public List<LessonResponse> getLessons(Long sectionId) {
        return lessonRepository.findBySectionIdOrderByOrderNo(sectionId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public LessonResponse getLessonById(Long lessonId) {
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found: " + lessonId));
        return mapToResponse(lesson);
    }

    public LessonResponse updateLesson(Long lessonId, LessonRequest request) {
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found: " + lessonId));

        if (request.getTitle() != null) lesson.setTitle(request.getTitle());
        if (request.getType() != null) lesson.setType(request.getType());
        if (request.getMarkdownContent() != null) lesson.setMarkdownContent(request.getMarkdownContent());
        if (request.getExampleCode() != null) lesson.setExampleCode(request.getExampleCode());
        if (request.getCodeLanguage() != null) lesson.setCodeLanguage(request.getCodeLanguage());
        if (request.getXpReward() != null) lesson.setXpReward(request.getXpReward());
        if (request.getOrderNo() != null) lesson.setOrderNo(request.getOrderNo());
        if (request.getIsFree() != null) lesson.setIsFree(request.getIsFree());

        return mapToResponse(lessonRepository.save(lesson));
    }

    public void deleteLesson(Long lessonId) {
        if (!lessonRepository.existsById(lessonId)) {
            throw new RuntimeException("Lesson not found: " + lessonId);
        }
        lessonRepository.deleteById(lessonId);
    }

    public LessonResponse mapToResponse(Lesson lesson) {
        return LessonResponse.builder()
                .id(lesson.getId())
                .title(lesson.getTitle())
                .type(lesson.getType())
                .markdownContent(lesson.getMarkdownContent())
                .exampleCode(lesson.getExampleCode())
                .codeLanguage(lesson.getCodeLanguage())
                .xpReward(lesson.getXpReward())
                .orderNo(lesson.getOrderNo())
                .isFree(lesson.getIsFree())
                .sectionId(lesson.getSection().getId())
                .completed(false) // enriched by progress service when needed
                .build();
    }
}