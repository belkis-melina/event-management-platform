import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  maxParticipants: number;
  currentParticipants: number;
  organizerId?: number;
}

@Injectable({
  providedIn: 'root'
})
export class MockEventService {
  private mockEvents: Event[] = [
    {
      id: 1,
      title: 'Tech Conference 2024',
      description: 'Annual technology conference with speakers from top companies',
      date: '2024-12-20T09:00:00',
      location: 'Convention Center, New York',
      maxParticipants: 200,
      currentParticipants: 150,
      organizerId: 1
    },
    {
      id: 2,
      title: 'Startup Networking',
      description: 'Networking event for startups and investors',
      date: '2024-12-22T18:00:00',
      location: 'Innovation Hub, San Francisco',
      maxParticipants: 100,
      currentParticipants: 75,
      organizerId: 2
    },
    {
      id: 3,
      title: 'AI & Machine Learning Workshop',
      description: 'Hands-on workshop on AI and ML technologies',
      date: '2024-12-25T10:00:00',
      location: 'Tech Campus, Boston',
      maxParticipants: 50,
      currentParticipants: 45,
      organizerId: 3
    }
  ];

  getAllEvents(): Observable<Event[]> {
    return of(this.mockEvents).pipe(delay(500)); // Simuler délai réseau
  }

  getEventById(id: number): Observable<Event> {
    const event = this.mockEvents.find(e => e.id === id);
    return of(event!).pipe(delay(300));
  }

  testConnection(): Observable<string> {
    return of('Mock Event Service OK').pipe(delay(200));
  }
}
