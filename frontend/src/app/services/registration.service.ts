import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { AuthService } from './auth.service';

export interface Registration {
  id?: number;
  eventId: number;
  userId: number;
  registrationDate: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {
  private apiUrl = 'http://localhost:8082/api/registrations';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  // S'inscrire à un événement
  registerForEvent(eventId: number): Observable<any> {
    const user = this.authService.getCurrentUser();
    
    if (!user) {
      throw new Error('Utilisateur non connecté');
    }

    const registrationData = {
      eventId: eventId,
      userId: user.id || 1, // Pour le mock
      registrationDate: new Date().toISOString(),
      status: 'PENDING'
    };

    console.log('Tentative d\'inscription:', registrationData);

    // Simulation pour le moment
    return of({
      success: true,
      message: 'Inscription réussie (mode démo)',
      registrationId: Date.now(),
      eventId: eventId
    }).pipe(
      tap(response => {
        console.log('Inscription simulée:', response);
        alert('🎟️ Inscription réussie !\n\nMode démonstration - À connecter à l\'API');
      }),
      catchError(error => {
        console.error('Erreur d\'inscription:', error);
        alert('❌ Erreur lors de l\'inscription');
        throw error;
      })
    );
  }

  // Vérifier si l'utilisateur est déjà inscrit
  checkRegistration(eventId: number): Observable<boolean> {
    // Simulation
    return of(false);
  }

  // Annuler une inscription
  cancelRegistration(registrationId: number): Observable<any> {
    return of({ success: true, message: 'Inscription annulée (mode démo)' });
  }

  // Obtenir les inscriptions d'un utilisateur
  getUserRegistrations(): Observable<Registration[]> {
    // Données mock
    return of([
      {
        id: 1,
        eventId: 1,
        userId: 1,
        registrationDate: '2024-12-18',
        status: 'CONFIRMED',
        eventTitle: 'Conférence Tech 2024',
        eventDate: '2024-12-20'
      },
      {
        id: 2,
        eventId: 2,
        userId: 1,
        registrationDate: '2024-12-17',
        status: 'PENDING',
        eventTitle: 'Startup Networking',
        eventDate: '2024-12-22'
      }
    ]);
  }

  // Test de connexion
  testConnection(): Observable<string> {
    return this.http.get(`${this.apiUrl}/test`, { responseType: 'text' })
      .pipe(
        catchError(error => {
          console.log('Registration service using mock mode');
          return of('Registration Service (Mock Mode)');
        })
      );
  }
}
