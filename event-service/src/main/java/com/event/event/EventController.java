package com.event.event;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/events")
public class EventController {
    
    @GetMapping("/test")
    public String test() {
        return "Event Service OK";
    }
    
    @GetMapping
    public List<Map<String, Object>> getAllEvents() {
        List<Map<String, Object>> events = new ArrayList<>();
        events.add(Map.of("id", 1, "title", "Conf?rence Java", "date", "2024-01-15", "location", "Paris"));
        events.add(Map.of("id", 2, "title", "Formation Spring", "date", "2024-01-20", "location", "Lyon"));
        return events;
    }
}
