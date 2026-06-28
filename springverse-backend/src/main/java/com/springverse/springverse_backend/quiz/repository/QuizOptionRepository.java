package com.springverse.springverse_backend.quiz.repository;

import com.springverse.springverse_backend.quiz.entity.QuizOption;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuizOptionRepository extends JpaRepository<QuizOption, Long> {
}