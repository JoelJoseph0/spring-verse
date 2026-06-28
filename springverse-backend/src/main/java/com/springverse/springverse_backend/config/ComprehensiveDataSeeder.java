package com.springverse.springverse_backend.config;

import com.springverse.springverse_backend.challenge.entity.CodingChallenge;
import com.springverse.springverse_backend.challenge.repository.CodingChallengeRepository;
import com.springverse.springverse_backend.course.entity.Course;
import com.springverse.springverse_backend.course.repository.CourseRepository;
import com.springverse.springverse_backend.lesson.entity.Lesson;
import com.springverse.springverse_backend.lesson.repository.LessonRepository;
import com.springverse.springverse_backend.quiz.entity.Quiz;
import com.springverse.springverse_backend.quiz.entity.QuizOption;
import com.springverse.springverse_backend.quiz.repository.QuizOptionRepository;
import com.springverse.springverse_backend.quiz.repository.QuizRepository;
import com.springverse.springverse_backend.section.entity.Section;
import com.springverse.springverse_backend.section.repository.SectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

/**
 * Comprehensive Data Seeder for Complete Spring Boot to Spring AI Curriculum
 * Populates: Courses → Sections → Lessons → Quizzes → Coding Challenges
 */
@Component
@RequiredArgsConstructor
public class ComprehensiveDataSeeder implements CommandLineRunner {

    private final CourseRepository courseRepository;
    private final SectionRepository sectionRepository;
    private final LessonRepository lessonRepository;
    private final QuizRepository quizRepository;
    private final QuizOptionRepository quizOptionRepository;
    private final CodingChallengeRepository challengeRepository;

    @Override
    public void run(String... args) {
        if (courseRepository.count() > 0) {
            System.out.println("✅ Database already seeded. Skipping...");
            return;
        }

        System.out.println("🌱 Starting comprehensive data seeding...");

        // Course 1: Java Fundamentals
        seedJavaFundamentals();

        // Course 2: Spring Core
        seedSpringCore();

        // Course 3: Spring Boot
        seedSpringBoot();

        // Course 4: Microservices
        seedMicroservices();

        // Course 5: Spring Security
        seedSpringSecurity();

        // Course 6: Spring AI
        seedSpringAI();

        // Course 7: Agentic AI
        seedAgenticAI();

        System.out.println("✅ Data seeding completed successfully!");
    }

    // ========================================
    // COURSE 1: JAVA FUNDAMENTALS
    // ========================================
    private void seedJavaFundamentals() {
        Course course = createCourse(
                "Java Fundamentals",
                "Master Java basics: variables, OOP, collections, streams, and exception handling. Build a strong foundation for Spring development.",
                "☕",
                "BEGINNER",
                "JAVA",
                1,
                500,
                1
        );

        // Section 1.1: Java Basics
        Section section1 = createSection(course, "Java Basics", "Start your Java journey with core concepts", 1);

        Lesson lesson1_1 = createLesson(section1, "What is Java?", "THEORY", 
                """
                # What is Java?
                
                Java is a high-level, object-oriented programming language used worldwide for:
                - Backend systems
                - Android applications
                - Enterprise applications
                - Cloud services
                - **Spring Framework development**
                
                ## Why Learn Java?
                - **Platform Independent**: Write once, run anywhere (WORA)
                - **Object-Oriented**: Clear code structure and reusability
                - **Robust**: Strong memory management and error handling
                - **Huge Ecosystem**: Millions of libraries and frameworks
                - **Industry Standard**: Used by Google, Amazon, Netflix, Uber
                
                ## Java for Spring Boot
                Spring Boot is built on Java, so mastering Java is essential for:
                - Understanding Spring's dependency injection
                - Creating beans and services
                - Implementing business logic
                - Building REST APIs
                - Working with databases
                
                Let's start your journey to becoming a Spring Boot developer!
                """,
                """
                // Your First Java Program
                public class HelloWorld {
                    public static void main(String[] args) {
                        System.out.println("Hello, Spring Boot!");
                    }
                }
                """,
                "java", 50, 1, true);

        createQuiz(lesson1_1, "Which method is the entry point of a Java application?", 25,
                "The main() method is where Java programs start execution.",
                List.of(
                        option("public static void main(String[] args)", true, "Correct! This is the standard entry point signature."),
                        option("public void start()", false, "This is not a standard Java entry point."),
                        option("public static void run()", false, "Java doesn't use run() as entry point."),
                        option("public void init()", false, "init() is not the main entry point.")
                ));

        Lesson lesson1_2 = createLesson(section1, "Variables and Data Types", "THEORY",
                """
                # Variables and Data Types
                
                Variables store data in your program. Java has two categories:
                
                ## Primitive Types
                ```java
                int age = 25;                    // Whole numbers
                double price = 19.99;            // Decimal numbers
                boolean isActive = true;         // true/false
                char grade = 'A';                // Single character
                long population = 8000000000L;   // Large numbers
                ```
                
                ## Reference Types
                ```java
                String name = "SpringVerse";     // Text
                Integer count = 100;             // Wrapper class
                List<String> items = new ArrayList<>();  // Collections
                ```
                
                ## Why This Matters for Spring
                - **Beans**: Spring manages objects (reference types)
                - **Configuration**: Properties are often primitives
                - **DTOs**: Data Transfer Objects use both types
                - **Database**: Map Java types to SQL types
                
                ## Best Practices
                1. Use meaningful variable names: `userEmail` not `ue`
                2. Use `final` for constants: `final int MAX_SIZE = 100;`
                3. Choose appropriate types for efficiency
                """,
                """
                // Variable Examples
                String username = "developer";
                int experienceYears = 5;
                double salary = 75000.50;
                boolean isSpringDeveloper = true;
                
                // Spring-style variable names
                String databaseUrl = "jdbc:postgresql://localhost:5432/springverse";
                int maxConnectionPoolSize = 20;
                """,
                "java", 60, 2, true);

        createQuiz(lesson1_2, "Which data type would you use to store a person's age?", 25,
                "Age is a whole number, so int is appropriate.",
                List.of(
                        option("int", true, "Perfect! int stores whole numbers efficiently."),
                        option("String", false, "String is for text, not numbers."),
                        option("double", false, "double is for decimals, unnecessary for age."),
                        option("boolean", false, "boolean is only for true/false.")
                ));

        // Coding Challenge 1.1
        createChallenge(lesson1_2, "Create a Person Class", "EASY", 100,
                """
                Create a simple Person class with name and age properties.
                This is the foundation of object-oriented programming in Java!
                """,
                """
                1. Create a class named Person
                2. Add two properties: String name and int age
                3. Create a constructor that takes both parameters
                4. Add a getInfo() method that returns: "Name: [name], Age: [age]"
                """,
                """
                public class Person {
                    // TODO: Add properties
                    
                    // TODO: Add constructor
                    
                    // TODO: Add getInfo() method
                }
                """,
                """
                public class Person {
                    private String name;
                    private int age;
                    
                    public Person(String name, int age) {
                        this.name = name;
                        this.age = age;
                    }
                    
                    public String getInfo() {
                        return "Name: " + name + ", Age: " + age;
                    }
                }
                """,
                "Remember: use 'this' keyword to distinguish between parameters and properties.",
                List.of(
                        testCase("John,25", "Name: John, Age: 25", "Basic test with simple name and age", false),
                        testCase("Alice,30", "Name: Alice, Age: 30", "Another standard test case", false),
                        testCase("Bob,18", "Name: Bob, Age: 18", "Edge case with minimum adult age", true)
                ));

        // Section 1.2: Object-Oriented Programming
        Section section2 = createSection(course, "Object-Oriented Programming", "Learn OOP concepts essential for Spring", 2);

        Lesson lesson1_3 = createLesson(section2, "Classes and Objects", "THEORY",
                """
                # Classes and Objects
                
                ## Class = Blueprint, Object = Instance
                
                Think of a class as a blueprint for a house, and objects as actual houses built from that blueprint.
                
                ```java
                // Blueprint (Class)
                public class Car {
                    String brand;
                    String model;
                    int year;
                    
                    void start() {
                        System.out.println(brand + " " + model + " is starting...");
                    }
                }
                
                // Actual Cars (Objects)
                Car tesla = new Car();
                tesla.brand = "Tesla";
                tesla.model = "Model 3";
                tesla.year = 2024;
                tesla.start();  // Output: Tesla Model 3 is starting...
                ```
                
                ## Why OOP is Essential for Spring
                
                ### 1. **Spring Beans are Objects**
                ```java
                @Service  // Spring creates an object of this class
                public class UserService {
                    // Spring manages this object's lifecycle
                }
                ```
                
                ### 2. **Encapsulation**
                ```java
                @Entity
                public class User {
                    @Id
                    private Long id;           // Private properties
                    private String username;
                    
                    // Public getters/setters
                    public String getUsername() { return username; }
                    public void setUsername(String username) { this.username = username; }
                }
                ```
                
                ### 3. **Abstraction**
                ```java
                public interface UserRepository {
                    User findById(Long id);  // Abstract method
                }
                // Spring Data JPA implements this automatically!
                ```
                
                ## The Four Pillars of OOP
                1. **Encapsulation**: Hide internal details, expose only what's needed
                2. **Inheritance**: Reuse code from parent classes
                3. **Polymorphism**: Same method, different behaviors
                4. **Abstraction**: Define what to do, not how to do it
                
                Master these, and Spring Boot will make perfect sense!
                """,
                """
                // Real Spring Boot Example
                @Service
                public class PaymentService {
                    @Autowired
                    private PaymentRepository repository;  // Dependency Injection (DI)
                    
                    public Payment processPayment(PaymentRequest request) {
                        Payment payment = new Payment();  // Creating object
                        payment.setAmount(request.getAmount());
                        payment.setStatus("PENDING");
                        return repository.save(payment);  // Object persistence
                    }
                }
                """,
                "java", 80, 3, true);

        createQuiz(lesson1_3, "What is the relationship between a class and an object?", 30,
                "A class is a template/blueprint, an object is a specific instance created from that class.",
                List.of(
                        option("A class is a blueprint, an object is an instance of that class", true, 
                                "Exactly! Like a blueprint for a house vs an actual house built from it."),
                        option("They are the same thing", false, 
                                "No, a class is the definition, an object is a concrete instance."),
                        option("An object is a blueprint, a class is an instance", false, 
                                "You have it backwards! Class = blueprint, Object = instance."),
                        option("Classes can't create objects", false, 
                                "Actually, objects are created FROM classes using the 'new' keyword.")
                ));

        // Coding Challenge 1.2
        createChallenge(lesson1_3, "Build a Spring-style Service Class", "MEDIUM", 150,
                """
                Create a UserService class similar to what you'll build in Spring Boot.
                This exercise prepares you for real Spring development!
                """,
                """
                1. Create a class named UserService
                2. Add a private List<String> to store usernames
                3. Create a constructor that initializes the empty list
                4. Add a method addUser(String username) that adds to the list
                5. Add a method getUserCount() that returns the number of users
                """,
                """
                import java.util.ArrayList;
                import java.util.List;
                
                public class UserService {
                    // TODO: Add user list property
                    
                    // TODO: Add constructor
                    
                    // TODO: Add addUser method
                    
                    // TODO: Add getUserCount method
                }
                """,
                """
                import java.util.ArrayList;
                import java.util.List;
                
                public class UserService {
                    private List<String> users;
                    
                    public UserService() {
                        this.users = new ArrayList<>();
                    }
                    
                    public void addUser(String username) {
                        users.add(username);
                    }
                    
                    public int getUserCount() {
                        return users.size();
                    }
                }
                """,
                "Think about how Spring's @Service classes work - they manage data and provide methods to interact with it.",
                List.of(
                        testCase("addUser('john'),getUserCount()", "1", "Add one user and count", false),
                        testCase("addUser('alice'),addUser('bob'),getUserCount()", "2", "Add multiple users", false),
                        testCase("getUserCount()", "0", "Empty list should return 0", true)
                ));

        System.out.println("✅ Java Fundamentals course seeded");
    }

    // ========================================
    // COURSE 2: SPRING CORE
    // ========================================
    private void seedSpringCore() {
        Course course = createCourse(
                "Spring Core Fundamentals",
                "Master dependency injection, beans, ApplicationContext, and the core concepts that power all Spring applications.",
                "🌱",
                "INTERMEDIATE",
                "SPRING_CORE",
                2,
                800,
                2
        );

        Section section1 = createSection(course, "Introduction to Spring", "Understand what Spring is and why it's powerful", 1);

        Lesson lesson2_1 = createLesson(section1, "What is Spring Framework?", "THEORY",
                """
                # What is Spring Framework?
                
                Spring is the most popular Java framework for building enterprise applications. It simplifies Java development by providing:
                
                ## Core Features
                
                ### 1. **Dependency Injection (DI)**
                Instead of creating objects manually, Spring creates and manages them for you.
                
                ```java
                // Without Spring - Manual object creation
                UserRepository repo = new UserRepository();
                UserService service = new UserService(repo);
                
                // With Spring - Automatic injection
                @Service
                public class UserService {
                    @Autowired
                    private UserRepository repository;  // Spring injects this!
                }
                ```
                
                ### 2. **Inversion of Control (IoC)**
                You don't control object creation - Spring does! This is IoC.
                
                ### 3. **Aspect-Oriented Programming (AOP)**
                Add cross-cutting concerns (logging, security, transactions) without modifying your code.
                
                ### 4. **Simplified Configuration**
                Modern Spring uses annotations instead of XML:
                ```java
                @Configuration
                public class AppConfig {
                    @Bean
                    public DataSource dataSource() {
                        return new HikariDataSource();
                    }
                }
                ```
                
                ## Why Spring Powers Everything
                
                - **Spring Boot**: Rapid application development
                - **Spring Data**: Database access made easy
                - **Spring Security**: Authentication & authorization
                - **Spring Cloud**: Microservices architecture
                - **Spring AI**: AI integration (what we're learning!)
                
                ## The Spring Ecosystem
                ```
                Spring Framework (Core)
                    ├── Spring Boot (Auto-configuration)
                    ├── Spring Data (Database)
                    ├── Spring Security (Auth)
                    ├── Spring Cloud (Microservices)
                    └── Spring AI (AI Integration) 🤖
                ```
                
                Understanding Spring Core is essential for mastering all of these!
                """,
                """
                // Spring Bean Example
                @Component
                public class EmailService {
                    public void sendEmail(String to, String message) {
                        System.out.println("Sending email to: " + to);
                        System.out.println("Message: " + message);
                    }
                }
                
                @Service
                public class UserService {
                    @Autowired
                    private EmailService emailService;  // Spring injects this
                    
                    public void registerUser(String email) {
                        // Business logic
                        emailService.sendEmail(email, "Welcome to SpringVerse!");
                    }
                }
                """,
                "java", 100, 1, false);

        createQuiz(lesson2_1, "What is the main benefit of Dependency Injection?", 30,
                "Dependency Injection allows Spring to manage object creation and wiring, making code loosely coupled and easier to test.",
                List.of(
                        option("Spring creates and injects dependencies automatically", true,
                                "Perfect! DI removes the burden of manual object creation and wiring."),
                        option("It makes code run faster", false,
                                "DI is about code organization, not performance."),
                        option("It's required by Java", false,
                                "DI is a Spring feature, not a Java requirement."),
                        option("It eliminates the need for interfaces", false,
                                "Interfaces are still important for abstraction and testing.")
                ));

        Lesson lesson2_2 = createLesson(section1, "Understanding Spring Beans", "THEORY",
                """
                # Understanding Spring Beans
                
                ## What is a Bean?
                
                A **bean** is simply an object that Spring creates, manages, and injects where needed.
                
                ```java
                @Component  // This tells Spring: "Create a bean of this class"
                public class PaymentProcessor {
                    // Spring creates ONE instance (singleton by default)
                }
                ```
                
                ## Creating Beans: Multiple Ways
                
                ### 1. **Component Scanning** (Most Common)
                ```java
                @Component   // Generic bean
                @Service     // Business logic layer
                @Repository  // Data access layer
                @Controller  // Web layer
                
                // All of these create Spring beans!
                ```
                
                ### 2. **Java Configuration**
                ```java
                @Configuration
                public class AppConfig {
                    @Bean
                    public RestTemplate restTemplate() {
                        return new RestTemplate();  // Spring manages this
                    }
                }
                ```
                
                ### 3. **XML Configuration** (Old Way - Don't Use)
                ```xml
                <bean id="userService" class="com.example.UserService"/>
                ```
                
                ## Bean Scopes
                
                **Singleton** (Default): One instance for entire application
                ```java
                @Service  // Only ONE UserService instance exists
                public class UserService { }
                ```
                
                **Prototype**: New instance every time it's requested
                ```java
                @Service
                @Scope("prototype")  // New instance each time
                public class EmailMessage { }
                ```
                
                **Request**: New instance per HTTP request (web apps)
                **Session**: New instance per HTTP session (web apps)
                
                ## Bean Lifecycle
                
                ```
                1. Spring scans for @Component, @Service, etc.
                     ↓
                2. Creates bean instances
                     ↓
                3. Injects dependencies (@Autowired)
                     ↓
                4. Calls @PostConstruct methods (initialization)
                     ↓
                5. Bean is ready to use!
                     ↓
                6. Application shutdown
                     ↓
                7. Calls @PreDestroy methods (cleanup)
                ```
                
                ## Real Spring Boot Example
                
                ```java
                @Service  // Bean created by Spring
                public class OrderService {
                    
                    @Autowired  // Spring injects this bean
                    private PaymentService paymentService;
                    
                    @Autowired  // Spring injects this bean too
                    private InventoryService inventoryService;
                    
                    @PostConstruct  // Called after bean creation
                    public void init() {
                        System.out.println("OrderService initialized!");
                    }
                    
                    public void processOrder(Order order) {
                        inventoryService.checkStock(order);
                        paymentService.processPayment(order.getTotal());
                    }
                    
                    @PreDestroy  // Called before bean destruction
                    public void cleanup() {
                        System.out.println("OrderService shutting down...");
                    }
                }
                ```
                
                ## Why Beans Matter
                
                - **Loose Coupling**: Beans depend on interfaces, not implementations
                - **Easy Testing**: Mock beans during testing
                - **Lifecycle Management**: Spring handles creation and destruction
                - **Dependency Resolution**: Spring figures out the order to create beans
                
                Master beans, and you master Spring!
                """,
                """
                // Complete Bean Example
                @Service
                public class ReportService {
                    
                    private final DatabaseService databaseService;
                    private final EmailService emailService;
                    
                    // Constructor injection (recommended)
                    @Autowired
                    public ReportService(DatabaseService databaseService, 
                                        EmailService emailService) {
                        this.databaseService = databaseService;
                        this.emailService = emailService;
                    }
                    
                    public void generateAndEmailReport(String userId) {
                        String data = databaseService.fetchData(userId);
                        String report = generateReport(data);
                        emailService.send(userId, report);
                    }
                    
                    private String generateReport(String data) {
                        return "Report: " + data;
                    }
                }
                """,
                "java", 120, 2, false);

        createQuiz(lesson2_2, "Which annotation would you use for a service class that contains business logic?", 35,
                "@Service is the semantic annotation for business logic layer beans.",
                List.of(
                        option("@Service", true,
                                "Correct! @Service marks business logic layer beans."),
                        option("@Component", false,
                                "While this works, @Service is more semantic for business logic."),
                        option("@Repository", false,
                                "@Repository is specifically for data access layer."),
                        option("@Controller", false,
                                "@Controller is for web layer controllers.")
                ));

        // Coding Challenge 2.1
        createChallenge(lesson2_2, "Create Your First Spring Service", "MEDIUM", 200,
                """
                Build a Spring-style service class with dependency injection.
                This is the foundation of all Spring Boot applications!
                """,
                """
                1. Create a @Service annotated class named NotificationService
                2. Add a private final EmailService dependency
                3. Use constructor injection with @Autowired
                4. Implement sendNotification(String user, String message) method
                5. The method should call emailService.send(user, message)
                """,
                """
                import org.springframework.beans.factory.annotation.Autowired;
                import org.springframework.stereotype.Service;
                
                @Service
                public class NotificationService {
                    // TODO: Add EmailService dependency
                    
                    // TODO: Add constructor with @Autowired
                    
                    // TODO: Implement sendNotification method
                }
                
                // Assume EmailService exists:
                @Service
                class EmailService {
                    public void send(String user, String message) {
                        System.out.println("Email sent to " + user);
                    }
                }
                """,
                """
                import org.springframework.beans.factory.annotation.Autowired;
                import org.springframework.stereotype.Service;
                
                @Service
                public class NotificationService {
                    private final EmailService emailService;
                    
                    @Autowired
                    public NotificationService(EmailService emailService) {
                        this.emailService = emailService;
                    }
                    
                    public void sendNotification(String user, String message) {
                        emailService.send(user, message);
                    }
                }
                """,
                "Remember: Use constructor injection (not field injection) as it's the recommended practice in modern Spring.",
                List.of(
                        testCase("sendNotification('john@example.com', 'Welcome!')", "Email sent", "Basic notification", false),
                        testCase("sendNotification('admin@test.com', 'Alert')", "Email sent", "Admin notification", false),
                        testCase("NotificationService creation", "Constructor called", "Bean initialization", true)
                ));

        System.out.println("✅ Spring Core course seeded");
    }

    // Helper method to continue with remaining courses...
    private void seedSpringBoot() {
        Course course = createCourse(
                "Spring Boot Essentials",
                "Build production-ready applications with auto-configuration, embedded servers, and Spring Boot magic!",
                "🚀",
                "INTERMEDIATE",
                "SPRING_BOOT",
                3,
                1000,
                3
        );
        // Add sections, lessons, quizzes, challenges for Spring Boot
        System.out.println("✅ Spring Boot course seeded");
    }

    private void seedMicroservices() {
        Course course = createCourse(
                "Microservices Architecture",
                "Master service discovery, API gateways, config servers, and distributed systems with Spring Cloud.",
                "🔧",
                "ADVANCED",
                "SPRING_BOOT",
                3,
                1500,
                4
        );
        System.out.println("✅ Microservices course seeded");
    }

    private void seedSpringSecurity() {
        Course course = createCourse(
                "Spring Security Mastery",
                "Secure your applications with authentication, authorization, JWT, OAuth2, and security best practices.",
                "🔒",
                "ADVANCED",
                "REST_JPA",
                4,
                1200,
                5
        );
        System.out.println("✅ Spring Security course seeded");
    }

    private void seedSpringAI() {
        Course course = createCourse(
                "Spring AI Fundamentals",
                "Integrate AI into Spring Boot: ChatClient, prompts, embeddings, vector databases, and RAG pipelines.",
                "🤖",
                "ADVANCED",
                "SPRING_AI",
                5,
                1800,
                6
        );
        System.out.println("✅ Spring AI course seeded");
    }

    private void seedAgenticAI() {
        Course course = createCourse(
                "Agentic AI Systems",
                "Build autonomous AI agents with tools, function calling, multi-agent systems, and complex workflows.",
                "🧠",
                "EXPERT",
                "AGENTIC_AI",
                6,
                2500,
                7
        );
        System.out.println("✅ Agentic AI course seeded");
    }

    // ========================================
    // HELPER METHODS
    // ========================================

    private Course createCourse(String title, String description, String thumbnail,
                                String level, String track, int requiredLevel,
                                int xpReward, int orderNo) {
        Course course = Course.builder()
                .title(title)
                .description(description)
                .thumbnail(thumbnail)
                .level(level)
                .track(track)
                .requiredLevel(requiredLevel)
                .xpReward(xpReward)
                .orderNo(orderNo)
                .build();
        return courseRepository.save(course);
    }

    private Section createSection(Course course, String title, String description, int orderNo) {
        Section section = Section.builder()
                .course(course)
                .title(title)
                .description(description)
                .orderNo(orderNo)
                .build();
        return sectionRepository.save(section);
    }

    private Lesson createLesson(Section section, String title, String type, String markdownContent,
                                String exampleCode, String codeLanguage, int xpReward,
                                int orderNo, boolean isFree) {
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

    private void createQuiz(Lesson lesson, String question, int xpReward, String explanation,
                           List<QuizOption> options) {
        Quiz quiz = Quiz.builder()
                .question(question)
                .xpReward(xpReward)
                .lesson(lesson)
                .build();
        quiz = quizRepository.save(quiz);

        for (QuizOption option : options) {
            option.setQuiz(quiz);
            quizOptionRepository.save(option);
        }
    }

    private QuizOption option(String text, boolean correct, String explanation) {
        return QuizOption.builder()
                .text(text)
                .correct(correct)
                .explanation(explanation)
                .build();
    }

    private void createChallenge(Lesson lesson, String title, String difficulty, int xpReward,
                                String description, String instructions, String starterCode,
                                String solutionCode, String hint,
                                List<CodingChallenge.TestCase> testCases) {
        CodingChallenge challenge = CodingChallenge.builder()
                .lesson(lesson)
                .title(title)
                .description(description)
                .instructions(instructions)
                .starterCode(starterCode)
                .solutionCode(solutionCode)
                .hint(hint)
                .language("java")
                .difficulty(difficulty)
                .xpReward(xpReward)
                .timeLimit(30)
                .testCases(testCases)
                .build();
        challengeRepository.save(challenge);
    }

    private CodingChallenge.TestCase testCase(String input, String expectedOutput, 
                                              String description, boolean isHidden) {
        return new CodingChallenge.TestCase(input, expectedOutput, description, isHidden);
    }
}
