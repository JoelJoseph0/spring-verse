package com.springverse.springverse_backend.course.controller;

import com.springverse.springverse_backend.course.dto.CourseRequest;
import com.springverse.springverse_backend.course.dto.CourseResponse;
import com.springverse.springverse_backend.course.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    @PostMapping
    public CourseResponse createCourse(@RequestBody CourseRequest request) {
        return courseService.createCourse(request);
    }

    
    @GetMapping
    public List<CourseResponse> getAllCourses(
            @RequestParam(defaultValue = "1") int userLevel
    ) {
        return courseService.getAllCourses(userLevel);
    }

    @GetMapping("/{id}")
    public CourseResponse getCourseById(
            @PathVariable Long id,
            @RequestParam(defaultValue = "1") int userLevel
    ) {
        return courseService.getCourseById(id, userLevel);
    }

    @PatchMapping("/{id}")
    public CourseResponse updateCourse(
            @PathVariable Long id,
            @RequestBody CourseRequest request
    ) {
        return courseService.updateCourse(id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteCourse(@PathVariable Long id) {
        courseService.deleteCourse(id);
    }
}