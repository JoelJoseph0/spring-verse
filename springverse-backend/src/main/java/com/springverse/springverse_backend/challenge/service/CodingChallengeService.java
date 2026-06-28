package com.springverse.springverse_backend.challenge.service;

import com.springverse.springverse_backend.challenge.dto.ChallengeResponse;
import com.springverse.springverse_backend.challenge.dto.ChallengeSubmissionRequest;
import com.springverse.springverse_backend.challenge.dto.ChallengeSubmissionResult;
import com.springverse.springverse_backend.challenge.entity.CodingChallenge;
import com.springverse.springverse_backend.challenge.repository.CodingChallengeRepository;
import com.springverse.springverse_backend.user.entity.User;
import com.springverse.springverse_backend.user.entity.XpLevelConfig;
import com.springverse.springverse_backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CodingChallengeService {

    private final CodingChallengeRepository challengeRepository;
    private final UserRepository userRepository;

    public List<ChallengeResponse> getChallengesByLesson(Long lessonId) {
        return challengeRepository.findByLessonId(lessonId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public ChallengeResponse getChallengeById(Long id) {
        CodingChallenge challenge = challengeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Challenge not found: " + id));
        return mapToResponse(challenge);
    }

    @Transactional
    public ChallengeSubmissionResult submitChallenge(ChallengeSubmissionRequest request) {
        CodingChallenge challenge = challengeRepository.findById(request.getChallengeId())
                .orElseThrow(() -> new RuntimeException("Challenge not found"));

        // Run tests against submitted code
        List<ChallengeSubmissionResult.TestResult> testResults = new ArrayList<>();
        int passedTests = 0;

        for (CodingChallenge.TestCase testCase : challenge.getTestCases()) {
            // In a real implementation, this would execute the code in a sandboxed environment
            // For now, we'll use a simplified validation
            String actualOutput = executeCode(request.getCode(), testCase.getInput());
            boolean passed = actualOutput.equals(testCase.getExpectedOutput());

            if (passed) passedTests++;

            testResults.add(ChallengeSubmissionResult.TestResult.builder()
                    .input(testCase.getInput())
                    .expectedOutput(testCase.getExpectedOutput())
                    .actualOutput(actualOutput)
                    .passed(passed)
                    .description(testCase.getDescription())
                    .build());
        }

        boolean allPassed = passedTests == challenge.getTestCases().size();
        Integer xpEarned = 0;

        // Award XP if all tests passed
        if (allPassed && request.getUserId() != null) {
            User user = userRepository.findById(request.getUserId()).orElse(null);
            if (user != null) {
                xpEarned = challenge.getXpReward() != null ? challenge.getXpReward() : 100;
                int newXp = user.getTotalXp() + xpEarned;
                user.setTotalXp(newXp);
                user.setCurrentLevel(XpLevelConfig.getLevelForXp(newXp));
                userRepository.save(user);
            }
        }

        String feedback = allPassed
                ? "🎉 Excellent! All tests passed! You've mastered this challenge."
                : String.format("Almost there! %d/%d tests passed. Review the failed cases and try again.",
                        passedTests, challenge.getTestCases().size());

        return ChallengeSubmissionResult.builder()
                .allTestsPassed(allPassed)
                .passedTests(passedTests)
                .totalTests(challenge.getTestCases().size())
                .xpEarned(xpEarned)
                .testResults(testResults)
                .feedback(feedback)
                .build();
    }

    /**
     * Simplified code execution - In production, use Docker containers or cloud sandboxes
     * For demo, this validates basic string operations
     */
    private String executeCode(String code, String input) {
        // This is a placeholder - real implementation would:
        // 1. Create isolated Docker container
        // 2. Write code to file
        // 3. Compile and run with timeout
        // 4. Capture output
        // 5. Clean up resources
        
        // For now, return a mock response
        return "Mock output for: " + input;
    }

    private ChallengeResponse mapToResponse(CodingChallenge challenge) {
        // Only show non-hidden test cases
        List<ChallengeResponse.TestCaseResponse> visibleTestCases = challenge.getTestCases()
                .stream()
                .filter(tc -> !Boolean.TRUE.equals(tc.getIsHidden()))
                .map(tc -> ChallengeResponse.TestCaseResponse.builder()
                        .input(tc.getInput())
                        .expectedOutput(tc.getExpectedOutput())
                        .description(tc.getDescription())
                        .build())
                .collect(Collectors.toList());

        return ChallengeResponse.builder()
                .id(challenge.getId())
                .title(challenge.getTitle())
                .description(challenge.getDescription())
                .instructions(challenge.getInstructions())
                .starterCode(challenge.getStarterCode())
                .hint(challenge.getHint())
                .language(challenge.getLanguage())
                .difficulty(challenge.getDifficulty())
                .xpReward(challenge.getXpReward())
                .timeLimit(challenge.getTimeLimit())
                .visibleTestCases(visibleTestCases)
                .build();
    }
}
