package com.springverse.springverse_backend.course.repository;

import com.springverse.springverse_backend.course.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findAllByOrderByOrderNoAsc();
    List<Course> findByTrackOrderByOrderNoAsc(String track);
}