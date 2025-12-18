package com.event.registration;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/registrations")
public class RegistrationController {
    
    @GetMapping("/test")
    public String test() {
        return "Registration Service OK";
    }
    
    @GetMapping
    public String getAll() {
        return "[]";
    }
}
