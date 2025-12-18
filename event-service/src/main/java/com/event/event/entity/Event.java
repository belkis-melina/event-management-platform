package com.event.event.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "events")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Event {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    @Column(length = 1000)
    private String description;
    
    private String type; // CONFERENCE, TRAINING, CONCERT, etc.
    
    @Column(nullable = false)
    private LocalDateTime date;
    
    private String location;
    private String city;
    private String country;
    
    private Integer maxParticipants = 100;
    private Integer currentParticipants = 0;
    
    private Long organizerId; // ID de l'organisateur
    
    private String imageUrl;
    
    private Boolean isActive = true;
    private LocalDateTime createdAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
