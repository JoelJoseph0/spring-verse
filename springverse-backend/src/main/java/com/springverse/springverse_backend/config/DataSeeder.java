package com.springverse.springverse_backend.config;

import com.springverse.springverse_backend.course.entity.Course;
import com.springverse.springverse_backend.course.repository.CourseRepository;
import com.springverse.springverse_backend.lesson.entity.Lesson;
import com.springverse.springverse_backend.lesson.repository.LessonRepository;
import com.springverse.springverse_backend.quiz.entity.Quiz;
import com.springverse.springverse_backend.quiz.entity.QuizOption;
import com.springverse.springverse_backend.quiz.repository.QuizRepository;
import com.springverse.springverse_backend.section.entity.Section;
import com.springverse.springverse_backend.section.repository.SectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final CourseRepository courseRepository;
    private final SectionRepository sectionRepository;
    private final LessonRepository lessonRepository;
    private final QuizRepository quizRepository;

    @Override
    public void run(String... args) {
        if (courseRepository.count() > 0) {
            return;
        }

        Course javaCourse = createCourse(
                "Java Fundamentals",
                "Master Java basics, OOP, collections, exceptions, and clean coding fundamentals.",
                "BEGINNER",
                "JAVA",
                1,
                500,
                1
        );

        Section javaIntro = createSection(
                javaCourse,
                "Java Basics",
                "Start your Java programming journey.",
                1
        );

        Lesson javaLesson1 = createLesson(
                javaIntro,
                "What is Java?",
                "THEORY",
                """
                # What is Java?

                Java is a high-level, object-oriented programming language used for backend systems, Android apps, enterprise applications, and cloud services.

                ## Why Java?
                - Platform independent
                - Strong OOP support
                - Huge ecosystem
                - Widely used in enterprise backend development
                """,
                """
                public class Main {
                    public static void main(String[] args) {
                        System.out.println("Hello Java");
                    }
                }
                """,
                "java",
                50,
                1,
                true
        );

        createQuiz(
                javaLesson1,
                "Which method is the entry point of a Java application?",
                25,
                List.of(
                        option("main", true),
                        option("start", false),
                        option("run", false),
                        option("init", false)
                )
        );

        Lesson javaLesson2 = createLesson(
                javaIntro,
                "Classes and Objects",
                "THEORY",
                """
                # Classes and Objects

                A class is a blueprint. An object is an instance of a class.

                ## Example
                If `Car` is a class, then `BMW` or `Tesla` can be objects.
                """,
                """
                class Car {
                    String brand;

                    void drive() {
                        System.out.println(brand + " is driving");
                    }
                }
                """,
                "java",
                60,
                2,
                true
        );

        createQuiz(
                javaLesson2,
                "What is an object in Java?",
                25,
                List.of(
                        option("An instance of a class", true),
                        option("A package", false),
                        option("A keyword", false),
                        option("A database table", false)
                )
        );

        Course springCoreCourse = createCourse(
                "Spring Core Fundamentals",
                "Learn dependency injection, beans, application context, and core Spring concepts.",
                "INTERMEDIATE",
                "SPRING_CORE",
                2,
                800,
                2
        );

        Section springCoreSection = createSection(
                springCoreCourse,
                "Spring Core Introduction",
                "Understand the foundation of Spring Framework.",
                1
        );

        Lesson springLesson1 = createLesson(
                springCoreSection,
                "What is Spring Framework?",
                "THEORY",
                """
                # Spring Framework

                Spring is a powerful Java framework for building enterprise applications.

                ## Core Ideas
                - Dependency Injection
                - Inversion of Control
                - Beans
                - ApplicationContext
                """,
                """
                @Component
                public class EmailService {
                    public void send() {
                        System.out.println("Email sent");
                    }
                }
                """,
                "java",
                70,
                1,
                false
        );

        createQuiz(
                springLesson1,
                "Which Spring concept helps manage object dependencies?",
                30,
                List.of(
                        option("Dependency Injection", true),
                        option("Inheritance", false),
                        option("Threading", false),
                        option("Serialization", false)
                )
        );

        Course springBootCourse = createCourse(
                "Spring Boot Fundamentals",
                "Build production-ready backend applications with Spring Boot.",
                "INTERMEDIATE",
                "SPRING_BOOT",
                3,
                1000,
                3
        );

        Section bootSection = createSection(
                springBootCourse,
                "Spring Boot Essentials",
                "Learn auto-configuration, starters, and embedded servers.",
                1
        );

        Lesson bootLesson1 = createLesson(
                bootSection,
                "Why Spring Boot?",
                "THEORY",
                """
                # Why Spring Boot?

                Spring Boot simplifies Spring application development.

                ## Benefits
                - Auto configuration
                - Embedded Tomcat
                - Starter dependencies
                - Production-ready actuator support
                """,
                """
                @SpringBootApplication
                public class DemoApplication {
                    public static void main(String[] args) {
                        SpringApplication.run(DemoApplication.class, args);
                    }
                }
                """,
                "java",
                80,
                1,
                false
        );

        createQuiz(
                bootLesson1,
                "Which annotation starts a Spring Boot app?",
                30,
                List.of(
                        option("@SpringBootApplication", true),
                        option("@Service", false),
                        option("@Entity", false),
                        option("@Repository", false)
                )
        );

        createCourse(
                "REST APIs with Spring Boot",
                "Design and build RESTful APIs using controllers, DTOs, validation, and exception handling.",
                "INTERMEDIATE",
                "REST_JPA",
                4,
                1200,
                4
        );

        createCourse(
                "Spring AI Fundamentals",
                "Learn prompts, chat clients, embeddings, vector databases, and RAG with Spring AI.",
                "ADVANCED",
                "SPRING_AI",
                5,
                1800,
                5
        );

        createCourse(
                "Agentic AI with Spring",
                "Build intelligent AI agents, tools, workflows, and autonomous systems.",
                "ADVANCED",
                "AGENTIC_AI",
                6,
                2500,
                6
        );
    }

    private Course createCourse(
            String title,
            String description,
            String level,
            String track,
            int requiredLevel,
            int xpReward,
            int orderNo
    ) {
        Course course = Course.builder()
                .title(title)
                .description(description)
                .thumbnail("")
                .level(level)
                .track(track)
                .requiredLevel(requiredLevel)
                .xpReward(xpReward)
                .orderNo(orderNo)
                .build();

        return courseRepository.save(course);
    }

    private Section createSection(
            Course course,
            String title,
            String description,
            int orderNo
    ) {
        Section section = Section.builder()
                .course(course)
                .title(title)
                .description(description)
                .orderNo(orderNo)
                .build();

        return sectionRepository.save(section);
    }

    private Lesson createLesson(
            Section section,
            String title,
            String type,
            String markdownContent,
            String exampleCode,
            String codeLanguage,
            int xpReward,
            int orderNo,
            boolean isFree
    ) {
        Lesson lesson = Lesson.builder()
                .section(section)
                .title(title)
                .type(type)
                .markdownContent(markdownContent)
                .exampleCode(exampleCode)
                .codeLanguage(codeLanguage)
                .xpReward(xpReward)
                .orderNo(orderNo)
                .isFree(isFree)
                .build();

        return lessonRepository.save(lesson);
    }

    private void createQuiz(
            Lesson lesson,
            String question,
            int xpReward,
            List<OptionSeed> options
    ) {
        Quiz quiz = Quiz.builder()
                .lesson(lesson)
                .question(question)
                .xpReward(xpReward)
                .build();

        for (OptionSeed seed : options) {
            quiz.getOptions().add(
                    QuizOption.builder()
                            .quiz(quiz)
                            .text(seed.text())
                            .correct(seed.correct())
                            .build()
            );
        }

        quizRepository.save(quiz);
    }

    private OptionSeed option(String text, boolean correct) {
        return new OptionSeed(text, correct);
    }

    private record OptionSeed(String text, boolean correct) {
    }
}