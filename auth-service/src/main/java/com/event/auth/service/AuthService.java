package com.event.auth.service;

import com.event.auth.dto.AuthResponse;
import com.event.auth.dto.LoginRequest;
import com.event.auth.dto.RegisterRequest;
import com.event.auth.entity.User;
import com.event.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        User user = new User(
            request.getUsername(),
            request.getEmail(),
            passwordEncoder.encode(request.getPassword()),
            request.getRole().toUpperCase()
        );
        
        userRepository.save(user);
        
        String token = jwtService.generateToken(user.getUsername(), user.getRole());
        
        return new AuthResponse(
            token,
            user.getId(),
            user.getUsername(),
            user.getRole(),
            "Registration successful"
        );
    }
    
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }
        
        String token = jwtService.generateToken(user.getUsername(), user.getRole());
        
        return new AuthResponse(
            token,
            user.getId(),
            user.getUsername(),
            user.getRole(),
            "Login successful"
        );
    }
}
