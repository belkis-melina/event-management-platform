package com.event.auth;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    
    @GetMapping("/test")
    public String test() {
        return "Auth Service OK";
    }
    
    @PostMapping("/login")
    public String login(@RequestBody LoginRequest request) {
        return "{ \"token\": \"test-jwt-token\", \"username\": \"" + request.username + "\" }";
    }
    
    // Classe interne
    static class LoginRequest {
        public String username;
        public String password;
    }
}
