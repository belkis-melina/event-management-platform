package com.event.event.repository;

import com.event.event.entity.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByOrganizerId(Long organizerId);
    List<Event> findByType(String type);
    List<Event> findByLocationContainingIgnoreCase(String location);
    List<Event> findByIsActiveTrue();
}
