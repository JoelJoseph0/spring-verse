package com.springverse.springverse_backend.section.service;

import com.springverse.springverse_backend.course.entity.Course;
import com.springverse.springverse_backend.course.repository.CourseRepository;
import com.springverse.springverse_backend.section.dto.SectionRequest;
import com.springverse.springverse_backend.section.dto.SectionResponse;
import com.springverse.springverse_backend.section.entity.Section;
import com.springverse.springverse_backend.section.repository.SectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SectionService {

    private final SectionRepository sectionRepository;
    private final CourseRepository courseRepository;

    public SectionResponse createSection(Long courseId, SectionRequest request) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found: " + courseId));

        Section section = Section.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .orderNo(request.getOrderNo())
                .course(course)
                .build();

        return mapToResponse(sectionRepository.save(section));
    }

    public List<SectionResponse> getSectionsByCourse(Long courseId) {
        return sectionRepository.findByCourseIdOrderByOrderNo(courseId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public SectionResponse updateSection(Long sectionId, SectionRequest request) {
        Section section = sectionRepository.findById(sectionId)
                .orElseThrow(() -> new RuntimeException("Section not found: " + sectionId));

        if (request.getTitle() != null) section.setTitle(request.getTitle());
        if (request.getDescription() != null) section.setDescription(request.getDescription());
        if (request.getOrderNo() != null) section.setOrderNo(request.getOrderNo());

        return mapToResponse(sectionRepository.save(section));
    }

    public void deleteSection(Long sectionId) {
        if (!sectionRepository.existsById(sectionId)) {
            throw new RuntimeException("Section not found: " + sectionId);
        }
        sectionRepository.deleteById(sectionId);
    }

    public SectionResponse mapToResponse(Section section) {
        return SectionResponse.builder()
                .id(section.getId())
                .title(section.getTitle())
                .description(section.getDescription())
                .orderNo(section.getOrderNo())
                .lessonCount(section.getLessons().size())
                .build();
    }
}