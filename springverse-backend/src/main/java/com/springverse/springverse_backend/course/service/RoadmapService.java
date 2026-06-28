package com.springverse.springverse_backend.course.service;

import com.springverse.springverse_backend.course.dto.CourseResponse;
import com.springverse.springverse_backend.course.dto.RoadmapResponse;
import com.springverse.springverse_backend.course.entity.Course;
import com.springverse.springverse_backend.course.repository.CourseRepository;
import com.springverse.springverse_backend.user.entity.XpLevelConfig;
import com.springverse.springverse_backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RoadmapService {

    private final CourseRepository courseRepository;
    private final CourseService courseService;
    private final UserRepository userRepository;

    // Track metadata — order matters for display
    private static final List<String[]> TRACK_META = List.of(
            new String[]{"JAVA",        "Java Fundamentals",   "☕", "1"},
            new String[]{"SPRING_CORE", "Spring Core",         "🌱", "2"},
            new String[]{"SPRING_BOOT", "Spring Boot",         "🚀", "3"},
            new String[]{"REST_JPA",    "REST & JPA",          "🗄️", "4"},
            new String[]{"SPRING_AI",   "Spring AI",           "🤖", "5"},
            new String[]{"AGENTIC_AI",  "Agentic AI",          "🧠", "6"}
    );

    public RoadmapResponse getRoadmap(Long userId) {
        int userLevel = 1;
        int userXp = 0;

        if (userId != null) {
            var userOpt = userRepository.findById(userId);
            if (userOpt.isPresent()) {
                userLevel = userOpt.get().getCurrentLevel();
                userXp = userOpt.get().getTotalXp();
            }
        }

        final int finalUserLevel = userLevel;
        final int finalUserXp = userXp;

        // Group courses by track
        Map<String, List<Course>> coursesByTrack = courseRepository.findAllByOrderByOrderNoAsc()
                .stream()
                .collect(Collectors.groupingBy(
                        c -> c.getTrack() != null ? c.getTrack() : "JAVA",
                        LinkedHashMap::new,
                        Collectors.toList()
                ));

        List<RoadmapResponse.RoadmapTrack> tracks = TRACK_META.stream()
                .map(meta -> {
                    String track = meta[0];
                    int requiredLevel = Integer.parseInt(meta[3]);
                    boolean unlocked = finalUserLevel >= requiredLevel;

                    List<CourseResponse> courses = coursesByTrack
                            .getOrDefault(track, Collections.emptyList())
                            .stream()
                            .map(c -> courseService.mapToResponse(c, finalUserLevel))
                            .toList();

                    return RoadmapResponse.RoadmapTrack.builder()
                            .track(track)
                            .trackTitle(meta[1])
                            .trackIcon(meta[2])
                            .requiredLevel(requiredLevel)
                            .unlocked(unlocked)
                            .courses(courses)
                            .build();
                })
                .toList();

        return RoadmapResponse.builder()
                .userLevel(finalUserLevel)
                .userLevelTitle(XpLevelConfig.getTitleForLevel(finalUserLevel))
                .userXp(finalUserXp)
                .xpToNextLevel(XpLevelConfig.getXpToNextLevel(finalUserXp, finalUserLevel))
                .progressPercent(XpLevelConfig.getProgressPercent(finalUserXp, finalUserLevel))
                .tracks(tracks)
                .build();
    }
}