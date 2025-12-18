import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-10">
          <!-- En-tête -->
          <div class="text-center mb-5">
            <div class="icon-circle bg-warning bg-opacity-10 mb-4">
              <i class="fas fa-calendar-plus fa-2x text-warning"></i>
            </div>
            <h1 class="h2 fw-bold text-warning">Créer un nouvel événement</h1>
            <p class="text-muted">Remplissez les informations pour créer votre événement</p>
          </div>

          <!-- Formulaire -->
          <div class="card border-warning">
            <div class="card-header bg-warning text-dark">
              <h5 class="mb-0">
                <i class="fas fa-info-circle me-2"></i>
                Informations de l'événement
              </h5>
            </div>
            
            <div class="card-body">
              <form #eventForm="ngForm" (ngSubmit)="onSubmit()">
                <div class="row">
                  <!-- Titre -->
                  <div class="col-md-12 mb-4">
                    <label class="form-label fw-bold">
                      <i class="fas fa-heading me-2 text-warning"></i>
                      Titre de l'événement *
                    </label>
                    <input type="text" 
                           class="form-control form-control-lg" 
                           [(ngModel)]="event.title" 
                           name="title"
                           placeholder="Ex: Conférence Tech 2024"
                           required>
                    <small class="form-text text-muted">
                      Donnez un titre attractif à votre événement
                    </small>
                  </div>

                  <!-- Description -->
                  <div class="col-md-12 mb-4">
                    <label class="form-label fw-bold">
                      <i class="fas fa-align-left me-2 text-warning"></i>
                      Description *
                    </label>
                    <textarea class="form-control" 
                              rows="4"
                              [(ngModel)]="event.description" 
                              name="description"
                              placeholder="Décrivez votre événement en détail..."
                              required></textarea>
                  </div>

                  <!-- Date et Lieu -->
                  <div class="col-md-6 mb-4">
                    <label class="form-label fw-bold">
                      <i class="fas fa-calendar-day me-2 text-warning"></i>
                      Date et heure *
                    </label>
                    <div class="input-group">
                      <input type="datetime-local" 
                             class="form-control" 
                             [(ngModel)]="event.date" 
                             name="date"
                             required>
                    </div>
                  </div>
                  
                  <div class="col-md-6 mb-4">
                    <label class="form-label fw-bold">
                      <i class="fas fa-map-marker-alt me-2 text-warning"></i>
                      Lieu *
                    </label>
                    <input type="text" 
                           class="form-control" 
                           [(ngModel)]="event.location" 
                           name="location"
                           placeholder="Ex: Paris, Salle des conférences"
                           required>
                  </div>

                  <!-- Catégorie et Type -->
                  <div class="col-md-6 mb-4">
                    <label class="form-label fw-bold">
                      <i class="fas fa-tag me-2 text-warning"></i>
                      Catégorie
                    </label>
                    <select class="form-select" 
                            [(ngModel)]="event.category" 
                            name="category">
                      <option *ngFor="let cat of categories" [value]="cat.value">
                        {{ cat.label }}
                      </option>
                    </select>
                  </div>
                  
                  <div class="col-md-6 mb-4">
                    <label class="form-label fw-bold">
                      <i class="fas fa-users me-2 text-warning"></i>
                      Participants maximum
                    </label>
                    <input type="number" 
                           class="form-control" 
                           [(ngModel)]="event.maxParticipants" 
                           name="maxParticipants"
                           min="1"
                           value="50">
                  </div>

                  <!-- Prix -->
                  <div class="col-md-6 mb-4">
                    <label class="form-label fw-bold">
                      <i class="fas fa-euro-sign me-2 text-warning"></i>
                      Prix d'entrée
                    </label>
                    <div class="input-group">
                      <input type="number" 
                             class="form-control" 
                             [(ngModel)]="event.price" 
                             name="price"
                             min="0"
                             step="0.01"
                             value="0">
                      <span class="input-group-text">€</span>
                    </div>
                    <small class="form-text text-muted">
                      Mettez 0 pour un événement gratuit
                    </small>
                  </div>

                  <!-- Image URL -->
                  <div class="col-md-6 mb-4">
                    <label class="form-label fw-bold">
                      <i class="fas fa-image me-2 text-warning"></i>
                      Image (URL)
                    </label>
                    <input type="text" 
                           class="form-control" 
                           [(ngModel)]="event.imageUrl" 
                           name="imageUrl"
                           placeholder="https://exemple.com/image.jpg">
                  </div>

                  <!-- Options supplémentaires -->
                  <div class="col-12 mb-4">
                    <label class="form-label fw-bold">
                      <i class="fas fa-cog me-2 text-warning"></i>
                      Options supplémentaires
                    </label>
                    <div class="form-check mb-2">
                      <input class="form-check-input" 
                             type="checkbox" 
                             [(ngModel)]="event.requireApproval" 
                             name="requireApproval">
                      <label class="form-check-label">
                        Exiger une approbation manuelle des inscriptions
                      </label>
                    </div>
                    <div class="form-check mb-2">
                      <input class="form-check-input" 
                             type="checkbox" 
                             [(ngModel)]="event.sendReminders" 
                             name="sendReminders">
                      <label class="form-check-label">
                        Envoyer des rappels automatiques aux participants
                      </label>
                    </div>
                    <div class="form-check">
                      <input class="form-check-input" 
                             type="checkbox" 
                             [(ngModel)]="event.allowWaitlist" 
                             name="allowWaitlist">
                      <label class="form-check-label">
                        Activer la liste d'attente si complet
                      </label>
                    </div>
                  </div>
                </div>

                <!-- Boutons -->
                <div class="d-flex justify-content-between mt-5 pt-4 border-top">
                  <button type="button" 
                          class="btn btn-outline-secondary" 
                          (click)="onCancel()">
                    <i class="fas fa-arrow-left me-2"></i>
                    Annuler
                  </button>
                  
                  <div>
                    <button type="button" 
                            class="btn btn-outline-warning me-2"
                            (click)="saveAsDraft()"
                            *ngIf="!isLoading">
                      <i class="fas fa-save me-2"></i>
                      Sauvegarder brouillon
                    </button>
                    <button type="submit" 
                            class="btn btn-warning"
                            [disabled]="isLoading || !eventForm.form.valid">
                      <i class="fas fa-rocket me-2"></i>
                      <span *ngIf="!isLoading">Créer l'événement</span>
                      <span *ngIf="isLoading">
                        <span class="spinner-border spinner-border-sm me-2"></span>
                        Création en cours...
                      </span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <!-- Aperçu -->
          <div class="card mt-4">
            <div class="card-header">
              <h5 class="mb-0">
                <i class="fas fa-eye me-2 text-info"></i>
                Aperçu
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-4">
                  <div class="card bg-light">
                    <div class="card-body text-center">
                      <i class="fas fa-calendar fa-3x text-warning mb-3"></i>
                      <h6>{{ event.title || 'Titre de l\'événement' }}</h6>
                      <p class="small text-muted mb-2">{{ event.category || 'Catégorie' }}</p>
                      <p class="small">{{ event.date ? (event.date | date) : 'Date' }}</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-8">
                  <h6>Détails de l'aperçu :</h6>
                  <ul class="list-unstyled">
                    <li><strong>Lieu :</strong> {{ event.location || 'Non spécifié' }}</li>
                    <li><strong>Participants :</strong> Max {{ event.maxParticipants || 50 }}</li>
                    <li><strong>Prix :</strong> {{ event.price === 0 ? 'Gratuit' : (event.price + '€') }}</li>
                    <li><strong>Statut :</strong> En attente de création</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .icon-circle {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    
    .card {
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    }
    
    .form-control, .form-select {
      border-radius: 10px;
      padding: 12px;
      border: 2px solid #e9ecef;
      transition: all 0.3s;
    }
    
    .form-control:focus, .form-select:focus {
      border-color: #ffc107;
      box-shadow: 0 0 0 0.25rem rgba(255, 193, 7, 0.25);
    }
    
    .form-control-lg {
      font-size: 1.1rem;
    }
    
    .btn-warning {
      background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%);
      border: none;
      font-weight: 500;
      padding: 12px 30px;
      border-radius: 10px;
    }
    
    .btn-warning:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(255, 193, 7, 0.3);
    }
  `]
})
export class EventFormComponent {
  event = {
    title: '',
    description: '',
    date: '',
    location: '',
    category: 'conference',
    maxParticipants: 50,
    price: 0,
    imageUrl: '',
    requireApproval: false,
    sendReminders: true,
    allowWaitlist: true
  };
  
  categories = [
    { value: 'conference', label: '🎤 Conférence' },
    { value: 'workshop', label: '🔧 Atelier' },
    { value: 'seminar', label: '📚 Séminaire' },
    { value: 'meetup', label: '👥 Rencontre' },
    { value: 'training', label: '🎓 Formation' },
    { value: 'other', label: '📌 Autre' }
  ];
  
  isLoading = false;

  constructor(private router: Router) {}

  onSubmit(): void {
    if (!this.event.title || !this.event.date || !this.event.location) {
      alert('Veuillez remplir les champs obligatoires');
      return;
    }

    this.isLoading = true;
    
    console.log('Événement créé:', this.event);
    
    // Simulation de création
    setTimeout(() => {
      this.isLoading = false;
      alert('🎉 Événement créé avec succès !');
      this.router.navigate(['/org/events']);
    }, 2000);
  }

  onCancel(): void {
    if (confirm('Voulez-vous vraiment annuler ? Les modifications seront perdues.')) {
      this.router.navigate(['/org/events']);
    }
  }

  saveAsDraft(): void {
    console.log('Brouillon sauvegardé:', this.event);
    alert('📝 Brouillon sauvegardé !');
  }
}
