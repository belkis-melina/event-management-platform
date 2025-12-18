import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-explorer',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container mt-5">
      <h1 class="text-center mb-4">🎯 Événements Disponibles</h1>
      
      <!-- Événement 1 -->
      <div class="card mb-3">
        <div class="card-body">
          <h3 class="card-title">Conférence Tech 2024</h3>
          <p class="card-text">
            <strong>📅 Date:</strong> 20 Décembre 2024<br>
            <strong>📍 Lieu:</strong> Paris, France<br>
            <strong>👥 Places:</strong> 150/200 disponibles<br>
            <strong>💰 Prix:</strong> Gratuit
          </p>
          <button class="btn btn-primary" (click)="showRegistrationForm(1)">
            📝 S'inscrire
          </button>
        </div>
      </div>

      <!-- Événement 2 -->
      <div class="card mb-3">
        <div class="card-body">
          <h3 class="card-title">Workshop Angular</h3>
          <p class="card-text">
            <strong>📅 Date:</strong> 22 Décembre 2024<br>
            <strong>📍 Lieu:</strong> Lyon, France<br>
            <strong>👥 Places:</strong> 30/50 disponibles<br>
            <strong>💰 Prix:</strong> 50€
          </p>
          <button class="btn btn-primary" (click)="showRegistrationForm(2)">
            📝 S'inscrire
          </button>
        </div>
      </div>

      <!-- Événement 3 -->
      <div class="card mb-3">
        <div class="card-body">
          <h3 class="card-title">Rencontre Startups</h3>
          <p class="card-text">
            <strong>📅 Date:</strong> 25 Décembre 2024<br>
            <strong>📍 Lieu:</strong> Bordeaux, France<br>
            <strong>👥 Places:</strong> 75/100 disponibles<br>
            <strong>💰 Prix:</strong> Gratuit
          </p>
          <button class="btn btn-primary" (click)="showRegistrationForm(3)">
            📝 S'inscrire
          </button>
        </div>
      </div>

      <!-- Formulaire d'inscription -->
      <div *ngIf="showForm" class="card mt-4">
        <div class="card-header bg-primary text-white">
          <h4 class="mb-0">📋 Formulaire d'inscription</h4>
        </div>
        <div class="card-body">
          <form (ngSubmit)="submitRegistration()">
            <div class="mb-3">
              <label class="form-label">Nom complet *</label>
              <input type="text" class="form-control" [(ngModel)]="registration.name" name="name" required>
            </div>
            
            <div class="mb-3">
              <label class="form-label">Email *</label>
              <input type="email" class="form-control" [(ngModel)]="registration.email" name="email" required>
            </div>
            
            <div class="mb-3">
              <label class="form-label">Téléphone</label>
              <input type="tel" class="form-control" [(ngModel)]="registration.phone" name="phone">
            </div>
            
            <div class="mb-3">
              <label class="form-label">Commentaire</label>
              <textarea class="form-control" [(ngModel)]="registration.comment" name="comment" rows="3"></textarea>
            </div>
            
            <div class="d-flex justify-content-between">
              <button type="button" class="btn btn-secondary" (click)="cancelRegistration()">
                ❌ Annuler
              </button>
              <button type="submit" class="btn btn-success">
                ✅ Confirmer l'inscription
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Message de confirmation -->
      <div *ngIf="showSuccess" class="alert alert-success mt-4">
        <h4>🎉 Inscription réussie !</h4>
        <p>Merci {{ registration.name }} ! Votre inscription à été enregistrée.</p>
        <p>Vous recevrez un email de confirmation à <strong>{{ registration.email }}</strong></p>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border-radius: 10px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    .card:hover {
      transform: translateY(-5px);
      transition: transform 0.3s;
    }
    .btn {
      border-radius: 8px;
      padding: 10px 20px;
    }
  `]
})
export class ExplorerComponent {
  showForm = false;
  showSuccess = false;
  selectedEventId = 0;
  
  registration = {
    name: '',
    email: '',
    phone: '',
    comment: ''
  };

  showRegistrationForm(eventId: number): void {
    this.selectedEventId = eventId;
    this.showForm = true;
    this.showSuccess = false;
    
    // Réinitialiser le formulaire
    this.registration = { name: '', email: '', phone: '', comment: '' };
  }

  submitRegistration(): void {
    if (!this.registration.name || !this.registration.email) {
      alert('Veuillez remplir les champs obligatoires (Nom et Email)');
      return;
    }

    console.log('Inscription envoyée:', {
      eventId: this.selectedEventId,
      ...this.registration
    });

    this.showForm = false;
    this.showSuccess = true;
    
    // Réinitialiser après 5 secondes
    setTimeout(() => {
      this.showSuccess = false;
    }, 5000);
  }

  cancelRegistration(): void {
    this.showForm = false;
    this.registration = { name: '', email: '', phone: '', comment: '' };
  }
}
