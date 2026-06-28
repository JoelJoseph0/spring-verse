package com.springverse.springverse_backend.challenge.controller;

import com.springverse.springverse_backend.challenge.dto.ChallengeResponse;
import com.springverse.springverse_backend.challenge.dto.ChallengeSubmissionRequest;
import com.springverse.springverse_backend.challenge.dto.ChallengeSubmissionResult;
import com.springverse.springverse_backend.challenge.service.CodingChallengeService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/challenges")
@RequiredArgsConstructor
public class CodingChallengeController {

    private final CodingChallengeService challengeService;

    @GetMapping("/lesson/{lessonId}")
    public List<ChallengeResponse> getChallengesByLesson(@PathVariable Long lessonId) {
        return challengeService.getChallengesByLesson(lessonId);
    }

    @GetMapping("/{id}")
    public ChallengeResponse getChallengeById(@PathVariable Long id) {
        return challengeService.getChallengeById(id);
    }

    @PostMapping("/submit")
    public ChallengeSubmissionResult submitChallenge(@RequestBody ChallengeSubmissionRequest request) {
        return challengeService.submitChallenge(request);
    }
}
