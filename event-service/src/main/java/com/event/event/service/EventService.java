package com.event.event.service;

import com.event.event.entity.Event;
import com.event.event.repository.EventRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EventService {
    
    private final EventRepository eventRepository;
    
    public List<Event> getAllEvents() {
        return eventRepository.findByIsActiveTrue();
    }
    
    public Event getEventById(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found with id: " + id));
    }
    
    public Event createEvent(Event event) {
        event.setCreatedAt(LocalDateTime.now());
        return eventRepository.save(event);
    }
    
    public Event updateEvent(Long id, Event eventDetails) {
        Event event = getEventById(id);
        
        event.setTitle(eventDetails.getTitle());
        event.setDescription(eventDetails.getDescription());
        event.setType(eventDetails.getType());
        event.setDate(eventDetails.getDate());
        event.setLocation(eventDetails.getLocation());
        event.setCity(eventDetails.getCity());
        event.setCountry(eventDetails.getCountry());
        event.setMaxParticipants(eventDetails.getMaxParticipants());
        event.setImageUrl(eventDetails.getImageUrl());
        
        return eventRepository.save(event);
    }
    
    public void deleteEvent(Long id) {
        Event event = getEventById(id);
        event.setIsActive(false);
        eventRepository.save(event);
    }
    
    public List<Event> getEventsByOrganizer(Long organizerId) {
        return eventRepository.findByOrganizerId(organizerId);
    }
    
    public List<Event> searchEvents(String keyword, String location) {
        if (keyword != null && !keyword.isEmpty()) {
            return eventRepository.findAll().stream()
                    .filter(e -> e.getTitle().toLowerCase().contains(keyword.toLowerCase()) ||
                               e.getDescription().toLowerCase().contains(keyword.toLowerCase()))
                    .toList();
        }
        
        if (location != null && !location.isEmpty()) {
            return eventRepository.findByLocationContainingIgnoreCase(location);
        }
        
        return getAllEvents();
    }
    
    public void incrementParticipants(Long eventId) {
        Event event = getEventById(eventId);
        if (event.getCurrentParticipants() < event.getMaxParticipants()) {
            event.setCurrentParticipants(event.getCurrentParticipants() + 1);
            eventRepository.save(event);
        }
    }
    
    public void decrementParticipants(Long eventId) {
        Event event = getEventById(eventId);
        if (event.getCurrentParticipants() > 0) {
            event.setCurrentParticipants(event.getCurrentParticipants() - 1);
            eventRepository.save(event);
        }
    }
}
