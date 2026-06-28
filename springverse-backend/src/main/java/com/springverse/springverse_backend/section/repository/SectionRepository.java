package com.springverse.springverse_backend.section.repository;

import com.springverse.springverse_backend.section.entity.Section;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SectionRepository extends JpaRepository<Section, Long> {
    List<Section> findByCourseIdOrderByOrderNo(Long courseId);
    void deleteByCourseId(Long courseId);
}