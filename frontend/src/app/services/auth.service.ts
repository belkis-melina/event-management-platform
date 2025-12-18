import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';

export interface User {
  id?: number;
  email: string;
  role: string;
  token?: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  role: string;
  userId?: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8081/api/auth';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUserSubject.next(JSON.parse(storedUser));
    }
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { email, password })
      .pipe(
        tap(response => {
          if (response.token) {
            const user: User = {
              email: response.email,
              role: response.role,
              token: response.token
            };
            this.setCurrentUser(user);
          }
        }),
        catchError(error => {
          console.error('Login error:', error);
          throw error;
        })
      );
  }

  mockLogin(email: string, password: string): Observable<LoginResponse> {
    console.log('Mock login for:', email);
    
    const role = (email.includes('org') || email.includes('organizer')) ? 'ORGANIZER' : 'PARTICIPANT';
    
    return of({
      token: 'mock-jwt-token-' + Date.now(),
      email: email,
      role: role,
      userId: 1
    }).pipe(
      tap(response => {
        const user: User = {
          email: response.email,
          role: response.role,
          token: response.token
        };
        this.setCurrentUser(user);
      })
    );
  }

  setCurrentUser(user: User): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  isAuthenticated(): boolean {
    return !!this.getCurrentUser();
  }

  getRole(): string | null {
    const user = this.getCurrentUser();
    return user ? user.role : null;
  }

  testConnection(): Observable<string> {
    return this.http.get(`${this.apiUrl}/test`, { responseType: 'text' })
      .pipe(
        catchError(error => {
          console.error('Auth service test error:', error);
          return of('Auth Service (Mock)');
        })
      );
  }
}
