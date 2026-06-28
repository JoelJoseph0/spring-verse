package com.springverse.springverse_backend.challenge.repository;

import com.springverse.springverse_backend.challenge.entity.CodingChallenge;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CodingChallengeRepository extends JpaRepository<CodingChallenge, Long> {
    List<CodingChallenge> findByLessonId(Long lessonId);
    List<CodingChallenge> findByDifficulty(String difficulty);
}
