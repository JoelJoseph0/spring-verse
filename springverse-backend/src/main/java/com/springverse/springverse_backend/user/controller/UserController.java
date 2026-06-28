package com.springverse.springverse_backend.user.controller;

import com.springverse.springverse_backend.user.dto.DailyLoginResponse;
import com.springverse.springverse_backend.user.dto.UserRequest;
import com.springverse.springverse_backend.user.dto.UserResponse;
import com.springverse.springverse_backend.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    public UserResponse registerOrGet(@RequestBody UserRequest request) {
        return userService.registerOrGet(request);
    }

    @GetMapping("/{id}")
    public UserResponse getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    @GetMapping("/by-username/{username}")
    public UserResponse getUserByUsername(@PathVariable String username) {
        return userService.getUserByUsername(username);
    }

    @PostMapping("/{id}/xp")
    public UserResponse addXp(
            @PathVariable Long id,
            @RequestParam int amount
    ) {
        return userService.addXp(id, amount);
    }

    @PostMapping("/{id}/streak")
    public UserResponse incrementStreak(@PathVariable Long id) {
        return userService.incrementStreak(id);
    }

    @PostMapping("/{id}/daily-login")
    public DailyLoginResponse handleDailyLogin(@PathVariable Long id) {
        return userService.handleDailyLogin(id);
    }

    @PutMapping("/{id}")
    public UserResponse updateUser(
            @PathVariable Long id,
            @RequestBody UserRequest request
    ) {
        return userService.updateUser(id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
    }
}