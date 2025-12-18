import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = 'test@test.com';
  password: string = 'password123';
  errorMessage: string = '';
  isLoading: boolean = false;
  useMock: boolean = true; // Changer à false pour utiliser le vrai backend

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    // Tester la connexion au service Auth
    this.authService.testConnection().subscribe({
      next: (response) => {
        console.log('Auth service test:', response);
        if (response.includes('OK')) {
          this.useMock = false;
          console.log('Using real auth backend');
        }
      },
      error: (error) => {
        console.log('Using mock auth (backend not available)');
        this.useMock = true;
      }
    });
  }

  onSubmit(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    if (this.useMock) {
      // Utiliser le mock
      this.authService.mockLogin(this.email, this.password).subscribe({
        next: (response) => {
          this.handleLoginSuccess(response);
        },
        error: (error) => {
          this.handleLoginError(error);
        }
      });
    } else {
      // Utiliser le vrai backend
      this.authService.login(this.email, this.password).subscribe({
        next: (response) => {
          this.handleLoginSuccess(response);
        },
        error: (error) => {
          this.handleLoginError(error);
        }
      });
    }
  }

  private handleLoginSuccess(response: any): void {
    this.isLoading = false;
    console.log('Login successful:', response);
    
    // Rediriger selon le rôle
    const user = this.authService.getCurrentUser();
    if (user?.role === 'PARTICIPANT') {
      this.router.navigate(['/part/dash']);
    } else if (user?.role === 'ORGANIZER') {
      this.router.navigate(['/org/dash']);
    } else {
      this.router.navigate(['/']);
    }
  }

  private handleLoginError(error: any): void {
    this.isLoading = false;
    this.errorMessage = 'Login failed. Please check your credentials.';
    console.error('Login error:', error);
  }

  registerAsParticipant(): void {
    this.email = 'participant@test.com';
    this.password = 'password123';
  }

  registerAsOrganizer(): void {
    this.email = 'organizer@test.com';
    this.password = 'password123';
  }
}
