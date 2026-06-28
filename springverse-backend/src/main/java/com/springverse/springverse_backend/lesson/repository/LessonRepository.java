package com.springverse.springverse_backend.lesson.repository;

import com.springverse.springverse_backend.lesson.entity.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LessonRepository extends JpaRepository<Lesson, Long> {
    List<Lesson> findBySectionIdOrderByOrderNo(Long sectionId);
}