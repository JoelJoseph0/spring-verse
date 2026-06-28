INSERT INTO courses
(title, description, thumbnail, level)
VALUES
    (
        'Spring Boot Fundamentals',
        'Learn Spring Boot from scratch',
        '',
        'Beginner'
    );

INSERT INTO sections
(title, order_no, course_id)
VALUES
    ('Introduction',1,1),
    ('Spring Core',2,1),
    ('Dependency Injection',3,1);

INSERT INTO lessons
(title, markdown_content, example_code, order_no, section_id)
VALUES
    (
        'What is Spring?',
        '# Spring Framework',
        'System.out.println("Hello");',
        1,
        1
    );