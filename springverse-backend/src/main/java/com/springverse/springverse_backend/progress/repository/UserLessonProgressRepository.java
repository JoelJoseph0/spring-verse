package com.springverse.springverse_backend.progress.repository;

import com.springverse.springverse_backend.progress.entity.UserLessonProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;
import java.util.Set;

public interface UserLessonProgressRepository
        extends JpaRepository<UserLessonProgress, Long> {

    boolean existsByUserIdAndLessonId(Long userId, Long lessonId);

    Optional<UserLessonProgress> findByUserIdAndLessonId(Long userId, Long lessonId);

    List<UserLessonProgress> findByUserId(Long userId);

    @Query("SELECT p.lesson.id FROM UserLessonProgress p WHERE p.user.id = :userId")
    Set<Long> findCompletedLessonIdsByUserId(Long userId);

    @Query("""
        SELECT COUNT(p) FROM UserLessonProgress p
        WHERE p.user.id = :userId
        AND p.lesson.section.course.id = :courseId
    """)
    long countCompletedLessonsInCourse(Long userId, Long courseId);
}