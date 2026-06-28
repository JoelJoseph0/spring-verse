package com.springverse.springverse_backend.quest.repository;

import com.springverse.springverse_backend.quest.entity.DailyQuestLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.Optional;

public interface DailyQuestLogRepository extends JpaRepository<DailyQuestLog, Long> {
    Optional<DailyQuestLog> findByUserIdAndQuestDate(Long userId, LocalDate date);
}