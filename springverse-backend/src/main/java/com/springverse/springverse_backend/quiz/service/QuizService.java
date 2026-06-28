package com.springverse.springverse_backend.quiz.service;

import com.springverse.springverse_backend.lesson.entity.Lesson;
import com.springverse.springverse_backend.lesson.repository.LessonRepository;
import com.springverse.springverse_backend.quiz.dto.*;
import com.springverse.springverse_backend.quiz.entity.Quiz;
import com.springverse.springverse_backend.quiz.entity.QuizOption;
import com.springverse.springverse_backend.quiz.repository.QuizOptionRepository;
import com.springverse.springverse_backend.quiz.repository.QuizRepository;
import com.springverse.springverse_backend.user.entity.User;
import com.springverse.springverse_backend.user.repository.UserRepository;
import com.springverse.springverse_backend.user.entity.XpLevelConfig;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository quizRepository;
    private final QuizOptionRepository quizOptionRepository;
    private final LessonRepository lessonRepository;
    private final UserRepository userRepository;

    public QuizResponse createQuiz(Long lessonId, QuizRequest request) {
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found: " + lessonId));

        Quiz quiz = Quiz.builder()
                .question(request.getQuestion())
                .xpReward(request.getXpReward() != null ? request.getXpReward() : 25)
                .lesson(lesson)
                .build();

        quiz = quizRepository.save(quiz);

        if (request.getOptions() != null) {
            for (QuizRequest.OptionRequest opt : request.getOptions()) {
                QuizOption option = QuizOption.builder()
                        .text(opt.getText())
                        .correct(opt.isCorrect())
                        .quiz(quiz)
                        .build();
                quiz.getOptions().add(quizOptionRepository.save(option));
            }
        }

        return mapToResponse(quiz, true);
    }

    public List<QuizResponse> getQuizzesByLesson(Long lessonId) {
        return quizRepository.findByLessonId(lessonId)
                .stream()
                // Do NOT expose correct answers to the client
                .map(q -> mapToResponse(q, false))
                .toList();
    }

    @Transactional
    public QuizAnswerResult checkAnswer(QuizAnswerRequest request) {
        Quiz quiz = quizRepository.findById(request.getQuizId())
                .orElseThrow(() -> new RuntimeException("Quiz not found: " + request.getQuizId()));

        QuizOption selected = quiz.getOptions().stream()
                .filter(o -> o.getId().equals(request.getSelectedOptionId()))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Option not found"));

        Long correctOptionId = quiz.getOptions().stream()
                .filter(QuizOption::isCorrect)
                .map(QuizOption::getId)
                .findFirst()
                .orElse(null);

        String explanation = quiz.getOptions().stream()
                .filter(o -> o.getId().equals(request.getSelectedOptionId()))
                .findFirst()
                .map(QuizOption::getExplanation)
                .orElse(null);

        boolean isCorrect = selected.isCorrect();
        int xpEarned = 0;
        int newTotalXp = 0;

        if (isCorrect && request.getUserId() != null) {
            User user = userRepository.findById(request.getUserId()).orElse(null);
            if (user != null) {
                xpEarned = quiz.getXpReward();
                int updatedXp = user.getTotalXp() + xpEarned;
                user.setTotalXp(updatedXp);
                user.setCurrentLevel(XpLevelConfig.getLevelForXp(updatedXp));
                userRepository.save(user);
                newTotalXp = updatedXp;
                
                // NOTE: DailyQuestService will be called from controller to track quiz completion
            }
        }

        return QuizAnswerResult.builder()
                .correct(isCorrect)
                .correctOptionId(correctOptionId)
                .explanation(explanation)
                .xpEarned(xpEarned)
                .newTotalXp(newTotalXp)
                .build();
    }

    private QuizResponse mapToResponse(Quiz quiz, boolean includeCorrect) {
        List<QuizResponse.OptionResponse> opts = quiz.getOptions()
                .stream()
                .map(o -> QuizResponse.OptionResponse.builder()
                        .id(o.getId())
                        .text(o.getText())
                        .correct(includeCorrect ? o.isCorrect() : null)
                        .build())
                .toList();

        return QuizResponse.builder()
                .id(quiz.getId())
                .question(quiz.getQuestion())
                .xpReward(quiz.getXpReward())
                .options(opts)
                .build();
    }
}