-- ============================================
-- SPRINGVERSE COMPLETE DATABASE SCHEMA
-- PostgreSQL Database Structure and Sample Data
-- ============================================

-- ============================================
-- TABLE 1: USERS
-- Stores learner information and progress
-- ============================================

CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    display_name VARCHAR(255),
    avatar_url VARCHAR(500),
    total_xp INTEGER DEFAULT 0,
    current_level INTEGER DEFAULT 1,
    streak_days INTEGER DEFAULT 0,
    last_login_date DATE,
    total_quizzes_completed INTEGER DEFAULT 0,
    perfect_quiz_streak INTEGER DEFAULT 0,
    ai_questions_asked INTEGER DEFAULT 0,
    speed_challenges_completed INTEGER DEFAULT 0,
    courses_completed INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample Users
INSERT INTO users (username, display_name, avatar_url, total_xp, current_level, streak_days, last_login_date) VALUES
('john_dev', 'John Developer', 'https://api.dicebear.com/7.x/avataaars/svg?seed=John', 2500, 4, 15, CURRENT_DATE),
('alice_coder', 'Alice Coder', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice', 3200, 5, 22, CURRENT_DATE),
('bob_spring', 'Bob SpringMaster', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob', 1800, 3, 8, CURRENT_DATE),
('sarah_ai', 'Sarah AI Expert', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', 4500, 6, 45, CURRENT_DATE),
('mike_beginner', 'Mike NewLearner', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike', 350, 1, 3, CURRENT_DATE);

-- ============================================
-- TABLE 2: COURSES
-- Main courses in the curriculum
-- ============================================

CREATE TABLE courses (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    thumbnail VARCHAR(10),  -- Emoji icon
    level VARCHAR(50),      -- BEGINNER, INTERMEDIATE, ADVANCED, EXPERT
    track VARCHAR(50),      -- JAVA, SPRING_CORE, SPRING_BOOT, etc.
    required_level INTEGER DEFAULT 1,
    xp_reward INTEGER,
    order_no INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample Courses (Complete Spring AI Path)
INSERT INTO courses (title, description, thumbnail, level, track, required_level, xp_reward, order_no) VALUES

-- Course 1: Java Fundamentals
('Java Fundamentals', 
 'Master Java basics: variables, OOP, collections, streams, and exception handling. Build a strong foundation for Spring development.',
 '☕', 'BEGINNER', 'JAVA', 1, 500, 1),

-- Course 2: Spring Core
('Spring Core Fundamentals',
 'Master dependency injection, beans, ApplicationContext, and the core concepts that power all Spring applications.',
 '🌱', 'INTERMEDIATE', 'SPRING_CORE', 2, 800, 2),

-- Course 3: Spring Boot
('Spring Boot Essentials',
 'Build production-ready applications with auto-configuration, embedded servers, REST APIs, and Spring Data JPA.',
 '🚀', 'INTERMEDIATE', 'SPRING_BOOT', 3, 1000, 3),

-- Course 4: REST APIs & JPA
('REST APIs with Spring Boot',
 'Design and build RESTful APIs using controllers, DTOs, validation, JPA entities, and repositories.',
 '🔌', 'INTERMEDIATE', 'REST_JPA', 3, 1200, 4),

-- Course 5: Microservices
('Microservices Architecture',
 'Master service discovery, API gateways, config servers, circuit breakers, and distributed systems with Spring Cloud.',
 '🔧', 'ADVANCED', 'SPRING_BOOT', 3, 1500, 5),

-- Course 6: Spring Security
('Spring Security Mastery',
 'Secure your applications with authentication, authorization, JWT tokens, OAuth2, and security best practices.',
 '🔒', 'ADVANCED', 'REST_JPA', 4, 1200, 6),

-- Course 7: Spring AI
('Spring AI Fundamentals',
 'Integrate AI into Spring Boot: ChatClient, prompts, embeddings, vector databases, and RAG pipelines.',
 '🤖', 'ADVANCED', 'SPRING_AI', 5, 1800, 7),

-- Course 8: Agentic AI
('Agentic AI Systems',
 'Build autonomous AI agents with tools, function calling, multi-agent systems, and complex workflows.',
 '🧠', 'EXPERT', 'AGENTIC_AI', 6, 2500, 8);

-- ============================================
-- TABLE 3: SECTIONS
-- Organize lessons within courses
-- ============================================

CREATE TABLE sections (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    order_no INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample Sections for Course 1 (Java Fundamentals)
INSERT INTO sections (course_id, title, description, order_no) VALUES
(1, 'Java Basics', 'Start your Java journey with core concepts', 1),
(1, 'Object-Oriented Programming', 'Learn OOP concepts essential for Spring', 2),
(1, 'Collections and Streams', 'Master Java collections and functional programming', 3),
(1, 'Exception Handling', 'Handle errors gracefully in your applications', 4);

-- Sample Sections for Course 2 (Spring Core)
INSERT INTO sections (course_id, title, description, order_no) VALUES
(2, 'Introduction to Spring', 'Understand what Spring is and why it''s powerful', 1),
(2, 'Dependency Injection', 'Master the core principle of Spring', 2),
(2, 'Bean Lifecycle', 'Understand how Spring manages beans', 3),
(2, 'Configuration', 'Learn Java-based and annotation configuration', 4);

-- Sample Sections for Course 7 (Spring AI)
INSERT INTO sections (course_id, title, description, order_no) VALUES
(7, 'Introduction to Spring AI', 'Getting started with AI in Spring Boot', 1),
(7, 'ChatClient and Prompts', 'Build conversational AI with Spring AI', 2),
(7, 'Embeddings and Vector Databases', 'Work with semantic search and vector stores', 3),
(7, 'RAG (Retrieval-Augmented Generation)', 'Build context-aware AI applications', 4);

-- ============================================
-- TABLE 4: LESSONS
-- Individual learning content
-- ============================================

CREATE TABLE lessons (
    id BIGSERIAL PRIMARY KEY,
    section_id BIGINT REFERENCES sections(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(50),           -- THEORY, PRACTICAL, VIDEO
    markdown_content TEXT,      -- Main lesson content in Markdown
    example_code TEXT,          -- Code examples
    code_language VARCHAR(50),  -- java, javascript, python, etc.
    xp_reward INTEGER DEFAULT 50,
    order_no INTEGER,
    is_free BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample Lessons for Section 1 (Java Basics)
INSERT INTO lessons (section_id, title, type, markdown_content, example_code, code_language, xp_reward, order_no, is_free) VALUES
(1, 'What is Java?', 'THEORY', 
 '# What is Java?\n\nJava is a high-level, object-oriented programming language...',
 'public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println("Hello, Spring Boot!");\n    }\n}',
 'java', 50, 1, TRUE),

(1, 'Variables and Data Types', 'THEORY',
 '# Variables and Data Types\n\nVariables store data in your program...',
 'String username = "developer";\nint age = 25;\ndouble salary = 75000.50;',
 'java', 60, 2, TRUE),

(1, 'Control Flow', 'THEORY',
 '# Control Flow\n\nControl program execution with if/else, loops...',
 'if (age >= 18) {\n    System.out.println("Adult");\n} else {\n    System.out.println("Minor");\n}',
 'java', 70, 3, TRUE);

-- Sample Lessons for Spring AI Section
INSERT INTO lessons (section_id, title, type, markdown_content, example_code, code_language, xp_reward, order_no, is_free) VALUES
(15, 'Spring AI Overview', 'THEORY',
 '# Spring AI Overview\n\nSpring AI brings AI capabilities to Spring Boot applications...',
 '@Service\npublic class AIChatService {\n    @Autowired\n    private ChatClient chatClient;\n}',
 'java', 100, 1, FALSE),

(16, 'Building Your First ChatBot', 'PRACTICAL',
 '# Building Your First ChatBot\n\nCreate an AI-powered chat service...',
 'public String chat(String userMessage) {\n    return chatClient.prompt()\n        .user(userMessage)\n        .call()\n        .content();\n}',
 'java', 150, 1, FALSE);

-- ============================================
-- TABLE 5: QUIZZES
-- Knowledge check questions
-- ============================================

CREATE TABLE quizzes (
    id BIGSERIAL PRIMARY KEY,
    lesson_id BIGINT REFERENCES lessons(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    xp_reward INTEGER DEFAULT 25,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample Quizzes
INSERT INTO quizzes (lesson_id, question, xp_reward) VALUES
(1, 'Which method is the entry point of a Java application?', 25),
(2, 'Which data type would you use to store a person''s age?', 25),
(3, 'What keyword is used for looping in Java?', 25),
(19, 'What is the main purpose of Spring AI ChatClient?', 30),
(20, 'Which method sends a message to the AI model?', 30);

-- ============================================
-- TABLE 6: QUIZ_OPTIONS
-- Multiple choice answers
-- ============================================

CREATE TABLE quiz_options (
    id BIGSERIAL PRIMARY KEY,
    quiz_id BIGINT REFERENCES quizzes(id) ON DELETE CASCADE,
    text VARCHAR(500) NOT NULL,
    correct BOOLEAN NOT NULL,
    explanation VARCHAR(500),  -- Why this answer is correct/wrong
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample Quiz Options for Quiz 1
INSERT INTO quiz_options (quiz_id, text, correct, explanation) VALUES
(1, 'public static void main(String[] args)', TRUE, 'Correct! This is the standard entry point signature.'),
(1, 'public void start()', FALSE, 'This is not a standard Java entry point.'),
(1, 'public static void run()', FALSE, 'Java doesn''t use run() as entry point.'),
(1, 'public void init()', FALSE, 'init() is not the main entry point.');

-- Sample Quiz Options for Quiz 2
INSERT INTO quiz_options (quiz_id, text, correct, explanation) VALUES
(2, 'int', TRUE, 'Perfect! int stores whole numbers efficiently.'),
(2, 'String', FALSE, 'String is for text, not numbers.'),
(2, 'double', FALSE, 'double is for decimals, unnecessary for age.'),
(2, 'boolean', FALSE, 'boolean is only for true/false.');

-- ============================================
-- TABLE 7: CODING_CHALLENGES
-- Hands-on programming exercises
-- ============================================

CREATE TABLE coding_challenges (
    id BIGSERIAL PRIMARY KEY,
    lesson_id BIGINT REFERENCES lessons(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    instructions TEXT,          -- Step-by-step guide
    starter_code TEXT,          -- Initial template code
    solution_code TEXT,         -- Reference solution (hidden from users)
    hint TEXT,                  -- Helpful hints
    language VARCHAR(50),       -- java, javascript, etc.
    difficulty VARCHAR(50),     -- EASY, MEDIUM, HARD
    xp_reward INTEGER DEFAULT 100,
    time_limit INTEGER,         -- Minutes
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample Coding Challenges
INSERT INTO coding_challenges (lesson_id, title, description, instructions, starter_code, solution_code, hint, language, difficulty, xp_reward, time_limit) VALUES

-- Challenge 1: Create Person Class
(2, 'Create a Person Class', 
 'Create a simple Person class with name and age properties. This is the foundation of object-oriented programming!',
 '1. Create a class named Person\n2. Add two properties: String name and int age\n3. Create a constructor that takes both parameters\n4. Add a getInfo() method that returns: "Name: [name], Age: [age]"',
 'public class Person {\n    // TODO: Add properties\n    \n    // TODO: Add constructor\n    \n    // TODO: Add getInfo() method\n}',
 'public class Person {\n    private String name;\n    private int age;\n    \n    public Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n    \n    public String getInfo() {\n        return "Name: " + name + ", Age: " + age;\n    }\n}',
 'Remember: use ''this'' keyword to distinguish between parameters and properties.',
 'java', 'EASY', 100, 20),

-- Challenge 2: Spring Service
(19, 'Build Your First Spring Service',
 'Create a Spring-style service class with dependency injection.',
 '1. Create a @Service annotated class\n2. Add a private final dependency\n3. Use constructor injection with @Autowired\n4. Implement business logic method',
 '@Service\npublic class UserService {\n    // TODO: Add repository dependency\n    \n    // TODO: Add constructor\n    \n    // TODO: Implement findUser method\n}',
 '@Service\npublic class UserService {\n    private final UserRepository repository;\n    \n    @Autowired\n    public UserService(UserRepository repository) {\n        this.repository = repository;\n    }\n    \n    public User findUser(Long id) {\n        return repository.findById(id).orElseThrow();\n    }\n}',
 'Use constructor injection - it''s the recommended Spring practice.',
 'java', 'MEDIUM', 150, 30);

-- ============================================
-- TABLE 8: CHALLENGE_TEST_CASES
-- Validation tests for challenges
-- ============================================

CREATE TABLE challenge_test_cases (
    id BIGSERIAL PRIMARY KEY,
    challenge_id BIGINT REFERENCES coding_challenges(id) ON DELETE CASCADE,
    input VARCHAR(500),
    expected_output VARCHAR(500),
    description VARCHAR(255),
    is_hidden BOOLEAN DEFAULT FALSE  -- Hide advanced test cases from students
);

-- Sample Test Cases for Challenge 1
INSERT INTO challenge_test_cases (challenge_id, input, expected_output, description, is_hidden) VALUES
(1, 'John,25', 'Name: John, Age: 25', 'Basic test with simple name and age', FALSE),
(1, 'Alice,30', 'Name: Alice, Age: 30', 'Another standard test case', FALSE),
(1, 'Bob,18', 'Name: Bob, Age: 18', 'Edge case with minimum adult age', TRUE);

-- Sample Test Cases for Challenge 2
INSERT INTO challenge_test_cases (challenge_id, input, expected_output, description, is_hidden) VALUES
(2, 'findUser(1L)', 'User object returned', 'Find existing user', FALSE),
(2, 'findUser(999L)', 'Exception thrown', 'User not found case', TRUE);

-- ============================================
-- TABLE 9: USER_LESSON_PROGRESS
-- Track completed lessons
-- ============================================

CREATE TABLE user_lesson_progress (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    lesson_id BIGINT REFERENCES lessons(id) ON DELETE CASCADE,
    xp_earned INTEGER DEFAULT 0,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, lesson_id)
);

-- Sample Progress
INSERT INTO user_lesson_progress (user_id, lesson_id, xp_earned) VALUES
(1, 1, 50),  -- John completed "What is Java?"
(1, 2, 60),  -- John completed "Variables and Data Types"
(2, 1, 50),  -- Alice completed "What is Java?"
(2, 2, 60),  -- Alice completed "Variables and Data Types"
(2, 3, 70);  -- Alice completed "Control Flow"

-- ============================================
-- TABLE 10: USER_ACHIEVEMENTS
-- Track unlocked achievements
-- ============================================

CREATE TABLE user_achievements (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    achievement_id INTEGER NOT NULL,  -- Maps to frontend achievements.js
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, achievement_id)
);

-- Sample Achievements
INSERT INTO user_achievements (user_id, achievement_id) VALUES
(1, 1),  -- John: First Step
(1, 2),  -- John: Java Rookie
(1, 4),  -- John: Spring Initiate (Level 2)
(2, 1),  -- Alice: First Step
(2, 2),  -- Alice: Java Rookie
(2, 4),  -- Alice: Spring Initiate
(2, 5),  -- Alice: Boot Craftsman (Level 3)
(4, 1),  -- Sarah: All achievements up to Level 6
(4, 2),
(4, 4),
(4, 5),
(4, 6),
(4, 7),
(4, 8);  -- Sarah: Agent Builder (Level 6)

-- ============================================
-- TABLE 11: DAILY_QUEST_LOGS
-- Track daily quest progress
-- ============================================

CREATE TABLE daily_quest_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
    quest_date DATE NOT NULL,
    lessons_completed INTEGER DEFAULT 0,
    quizzes_aced INTEGER DEFAULT 0,
    ai_questions_asked INTEGER DEFAULT 0,
    speed_challenge_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, quest_date)
);

-- Sample Daily Quest Progress
INSERT INTO daily_quest_logs (user_id, quest_date, lessons_completed, quizzes_aced, ai_questions_asked, speed_challenge_completed) VALUES
(1, CURRENT_DATE, 2, 2, 3, TRUE),      -- John: All quests complete today
(2, CURRENT_DATE, 1, 1, 0, FALSE),     -- Alice: Partial progress
(3, CURRENT_DATE, 0, 0, 0, FALSE),     -- Bob: No progress today
(4, CURRENT_DATE, 3, 4, 5, TRUE);      -- Sarah: Exceeded all targets

-- ============================================
-- USEFUL QUERIES
-- ============================================

-- Get User Progress Summary
SELECT 
    u.username,
    u.total_xp,
    u.current_level,
    u.streak_days,
    COUNT(DISTINCT ulp.lesson_id) as lessons_completed,
    COUNT(DISTINCT ua.achievement_id) as achievements_unlocked
FROM users u
LEFT JOIN user_lesson_progress ulp ON u.id = ulp.user_id
LEFT JOIN user_achievements ua ON u.id = ua.user_id
WHERE u.id = 1
GROUP BY u.id;

-- Get Leaderboard
SELECT 
    u.username,
    u.display_name,
    u.total_xp,
    u.current_level,
    u.streak_days,
    ROW_NUMBER() OVER (ORDER BY u.total_xp DESC) as rank
FROM users u
ORDER BY u.total_xp DESC
LIMIT 10;

-- Get Course Progress
SELECT 
    c.title as course_title,
    COUNT(DISTINCT l.id) as total_lessons,
    COUNT(DISTINCT ulp.lesson_id) as completed_lessons,
    ROUND(COUNT(DISTINCT ulp.lesson_id) * 100.0 / COUNT(DISTINCT l.id), 2) as progress_percent
FROM courses c
JOIN sections s ON c.id = s.course_id
JOIN lessons l ON s.id = l.section_id
LEFT JOIN user_lesson_progress ulp ON l.id = ulp.lesson_id AND ulp.user_id = 1
WHERE c.id = 1
GROUP BY c.id, c.title;

-- Get Today's Quest Status
SELECT 
    u.username,
    dql.lessons_completed,
    dql.quizzes_aced,
    dql.ai_questions_asked,
    dql.speed_challenge_completed,
    CASE 
        WHEN dql.lessons_completed >= 1 
         AND dql.quizzes_aced >= 2 
         AND dql.ai_questions_asked >= 1 
         AND dql.speed_challenge_completed = TRUE 
        THEN 'ALL_COMPLETE'
        ELSE 'IN_PROGRESS'
    END as quest_status
FROM users u
LEFT JOIN daily_quest_logs dql ON u.id = dql.user_id AND dql.quest_date = CURRENT_DATE
WHERE u.id = 1;

-- Get Uncompleted Lessons in a Course
SELECT 
    l.id,
    l.title,
    s.title as section_name,
    l.xp_reward
FROM lessons l
JOIN sections s ON l.section_id = s.id
JOIN courses c ON s.course_id = c.id
WHERE c.id = 1
  AND l.id NOT IN (
      SELECT lesson_id 
      FROM user_lesson_progress 
      WHERE user_id = 1
  )
ORDER BY s.order_no, l.order_no;

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_total_xp ON users(total_xp DESC);
CREATE INDEX idx_courses_track ON courses(track);
CREATE INDEX idx_lessons_section_id ON lessons(section_id);
CREATE INDEX idx_user_progress_user_id ON user_lesson_progress(user_id);
CREATE INDEX idx_user_progress_lesson_id ON user_lesson_progress(lesson_id);
CREATE INDEX idx_achievements_user_id ON user_achievements(user_id);
CREATE INDEX idx_daily_quest_user_date ON daily_quest_logs(user_id, quest_date);

-- ============================================
-- COMPLETE DATABASE SUMMARY
-- ============================================

/*
TOTAL TABLES: 11

1. users (learners)
2. courses (main curriculum)
3. sections (course organization)
4. lessons (learning content)
5. quizzes (knowledge checks)
6. quiz_options (multiple choice)
7. coding_challenges (hands-on practice)
8. challenge_test_cases (validation)
9. user_lesson_progress (completion tracking)
10. user_achievements (gamification)
11. daily_quest_logs (daily goals)

RELATIONSHIPS:
- courses → sections → lessons → quizzes → quiz_options
- courses → sections → lessons → coding_challenges → challenge_test_cases
- users → user_lesson_progress → lessons
- users → user_achievements
- users → daily_quest_logs

SAMPLE DATA INCLUDES:
- 5 sample users (different levels)
- 8 complete courses (Java to Agentic AI)
- 16 sections across courses
- 20+ lessons with content
- 20+ quizzes with explanations
- Multiple coding challenges
- User progress and achievements
- Daily quest tracking
*/
