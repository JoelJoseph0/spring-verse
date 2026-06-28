package com.springverse.springverse_backend.user.dto;

import lombok.Data;

@Data
public class UserRequest {
    private String username;
    private String displayName;
    private String avatarUrl;
}