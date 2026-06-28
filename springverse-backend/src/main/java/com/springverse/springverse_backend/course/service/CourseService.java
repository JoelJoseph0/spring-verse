package com.springverse.springverse_backend.course.service;

import com.springverse.springverse_backend.course.dto.CourseRequest;
import com.springverse.springverse_backend.course.dto.CourseResponse;
import com.springverse.springverse_backend.course.entity.Course;
import com.springverse.springverse_backend.course.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseResponse createCourse(CourseRequest request) {
        Course course = Course.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .thumbnail(request.getThumbnail())
                .level(request.getLevel())
                .track(request.getTrack())
                .requiredLevel(
                        request.getRequiredLevel() != null
                                ? request.getRequiredLevel()
                                : 1
                )
                .xpReward(
                        request.getXpReward() != null
                                ? request.getXpReward()
                                : 500
                )
                .orderNo(
                        request.getOrderNo() != null
                                ? request.getOrderNo()
                                : 1
                )
                .build();

        return mapToResponse(courseRepository.save(course), 1);
    }

    /**
     * Returns all courses with lock status set based on the user's current level.
     * Pass userLevel = 1 for unauthenticated requests (only level-1 courses unlocked).
     */
    public List<CourseResponse> getAllCourses(int userLevel) {
        return courseRepository.findAllByOrderByOrderNoAsc()
                .stream()
                .map(c -> mapToResponse(c, userLevel))
                .toList();
    }

    public CourseResponse getCourseById(Long id, int userLevel) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found: " + id));
        return mapToResponse(course, userLevel);
    }

    public CourseResponse updateCourse(Long id, CourseRequest request) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found: " + id));

        if (request.getTitle() != null) course.setTitle(request.getTitle());
        if (request.getDescription() != null) course.setDescription(request.getDescription());
        if (request.getThumbnail() != null) course.setThumbnail(request.getThumbnail());
        if (request.getLevel() != null) course.setLevel(request.getLevel());
        if (request.getTrack() != null) course.setTrack(request.getTrack());
        if (request.getRequiredLevel() != null) course.setRequiredLevel(request.getRequiredLevel());
        if (request.getXpReward() != null) course.setXpReward(request.getXpReward());
        if (request.getOrderNo() != null) course.setOrderNo(request.getOrderNo());

        return mapToResponse(courseRepository.save(course), 1);
    }

    public void deleteCourse(Long id) {
        if (!courseRepository.existsById(id)) {
            throw new RuntimeException("Course not found: " + id);
        }
        courseRepository.deleteById(id);
    }

    public CourseResponse mapToResponse(Course course, int userLevel) {
        int lessonCount = course.getSections()
                .stream()
                .mapToInt(s -> s.getLessons().size())
                .sum();

        return CourseResponse.builder()
                .id(course.getId())
                .title(course.getTitle())
                .description(course.getDescription())
                .thumbnail(course.getThumbnail())
                .level(course.getLevel())
                .track(course.getTrack())
                .requiredLevel(course.getRequiredLevel())
                .xpReward(course.getXpReward())
                .orderNo(course.getOrderNo())
                .sectionCount(course.getSections().size())
                .lessonCount(lessonCount)
                .locked(userLevel < course.getRequiredLevel())
                .build();
    }
}