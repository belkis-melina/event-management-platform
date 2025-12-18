import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

export interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  description?: string;
  maxParticipants?: number;
  currentParticipants?: number;
  organizerId?: number;
  organizerName?: string;
  category?: string;
  price?: number;
  imageUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private apiUrl = 'http://localhost:8082/api/events';

  constructor(private http: HttpClient) {}

  // Tester la connexion au service
  testConnection(): Observable<string> {
    return this.http.get(`${this.apiUrl}/test`, { responseType: 'text' })
      .pipe(
        catchError(error => {
          console.error('Event service test error:', error);
          return of('Event Service (Mock Mode)');
        })
      );
  }

  // Récupérer tous les événements
  getAllEvents(): Observable<Event[]> {
    return this.http.get<any[]>(this.apiUrl)
      .pipe(
        tap(rawEvents => console.log('Raw events from API:', rawEvents)),
        map(rawEvents => this.transformEvents(rawEvents)),
        tap(transformedEvents => console.log('Transformed events:', transformedEvents)),
        catchError(error => {
          console.error('Error fetching events from API:', error);
          console.log('Falling back to mock data');
          return of(this.getMockEvents());
        })
      );
  }

  getEventById(id: number): Observable<Event> {
    return this.http.get<Event>(`${this.apiUrl}/${id}`)
      .pipe(
        map(event => this.enrichEventData(event)),
        catchError(error => {
          console.error(`Error fetching event ${id}:`, error);
          const mockEvent = this.getMockEvents().find(e => e.id === id);
          return of(mockEvent!);
        })
      );
  }

  createEvent(event: Event): Observable<Event> {
    return this.http.post<Event>(this.apiUrl, event);
  }

  updateEvent(id: number, event: Event): Observable<Event> {
    return this.http.put<Event>(`${this.apiUrl}/${id}`, event);
  }

  deleteEvent(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Transformer les données de l'API pour qu'elles correspondent à notre interface
  private transformEvents(rawEvents: any[]): Event[] {
    return rawEvents.map((rawEvent, index) => {
      // Les données de base de l'API
      const baseEvent: Event = {
        id: rawEvent.id || index + 1,
        title: rawEvent.title || 'Untitled Event',
        date: rawEvent.date || new Date().toISOString().split('T')[0],
        location: rawEvent.location || 'Location not specified'
      };

      // Enrichir avec des données par défaut pour les propriétés manquantes
      return this.enrichEventData(baseEvent);
    });
  }

  // Enrichir un événement avec des données par défaut
  private enrichEventData(event: Event): Event {
    return {
      ...event,
      description: event.description || `Join us for ${event.title} in ${event.location}`,
      maxParticipants: event.maxParticipants || 100,
      currentParticipants: event.currentParticipants || Math.floor(Math.random() * 80) + 10,
      organizerName: event.organizerName || 'Event Organizer',
      category: event.category || this.guessCategory(event.title),
      price: event.price || 0,
      imageUrl: event.imageUrl || this.getDefaultImage(event.category || 'General')
    };
  }

  private guessCategory(title: string): string {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('java') || lowerTitle.includes('tech') || lowerTitle.includes('coding')) {
      return 'Technology';
    } else if (lowerTitle.includes('formation') || lowerTitle.includes('training') || lowerTitle.includes('workshop')) {
      return 'Workshop';
    } else if (lowerTitle.includes('conférence') || lowerTitle.includes('conference')) {
      return 'Conference';
    }
    return 'General';
  }

  private getDefaultImage(category: string): string {
    const images = {
      'Technology': 'https://via.placeholder.com/300x200/007bff/ffffff?text=Tech',
      'Workshop': 'https://via.placeholder.com/300x200/17a2b8/ffffff?text=Workshop',
      'Conference': 'https://via.placeholder.com/300x200/6f42c1/ffffff?text=Conference',
      'General': 'https://via.placeholder.com/300x200/6c757d/ffffff?text=Event'
    };
    return images[category as keyof typeof images] || images['General'];
  }

  // Données mock pour le développement
  private getMockEvents(): Event[] {
    return [
      {
        id: 1,
        title: 'Conférence Java',
        description: 'Join us for an exciting Java conference in Paris',
        date: '2024-01-15',
        location: 'Paris',
        maxParticipants: 200,
        currentParticipants: 150,
        organizerName: 'Java User Group',
        category: 'Technology',
        price: 0,
        imageUrl: 'https://via.placeholder.com/300x200/007bff/ffffff?text=Java+Conf'
      },
      {
        id: 2,
        title: 'Formation Spring',
        description: 'Comprehensive Spring framework training workshop',
        date: '2024-01-20',
        location: 'Lyon',
        maxParticipants: 50,
        currentParticipants: 35,
        organizerName: 'Spring Academy',
        category: 'Workshop',
        price: 299,
        imageUrl: 'https://via.placeholder.com/300x200/17a2b8/ffffff?text=Spring+Training'
      }
    ];
  }
}

