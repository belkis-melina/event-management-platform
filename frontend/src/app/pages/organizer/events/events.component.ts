import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface OrganizerEvent {
  id: number;
  title: string;
  date: string;
  location: string;
  category: string;
  status: string;
  participants: number;
  maxParticipants: number;
  revenue: number;
}

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="container-fluid py-4">
      <!-- En-tête -->
      <div class="row mb-4">
        <div class="col">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <h1 class="h2 fw-bold text-warning">
                <i class="fas fa-calendar-alt me-2"></i>
                Mes Événements
              </h1>
              <p class="text-muted mb-0">Gérez tous vos événements créés</p>
            </div>
            <a routerLink="/org/events/new" class="btn btn-warning btn-lg">
              <i class="fas fa-plus-circle me-2"></i>
              Nouvel événement
            </a>
          </div>
        </div>
      </div>

      <!-- Statistiques rapides -->
      <div class="row mb-4">
        <div class="col-md-3">
          <div class="card bg-gradient-warning text-white">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h6 class="mb-0">Total</h6>
                  <h2 class="my-2">{{ getTotalEvents() }}</h2>
                  <small>Tous événements</small>
                </div>
                <i class="fas fa-calendar fa-2x opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-md-3">
          <div class="card bg-gradient-success text-white">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h6 class="mb-0">Actifs</h6>
                  <h2 class="my-2">{{ getActiveEvents() }}</h2>
                  <small>En cours</small>
                </div>
                <i class="fas fa-play-circle fa-2x opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-md-3">
          <div class="card bg-gradient-info text-white">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h6 class="mb-0">Participants</h6>
                  <h2 class="my-2">{{ getTotalParticipants() }}</h2>
                  <small>Total inscrits</small>
                </div>
                <i class="fas fa-users fa-2x opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
        
        <div class="col-md-3">
          <div class="card bg-gradient-danger text-white">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h6 class="mb-0">Revenus</h6>
                  <h2 class="my-2">{{ getTotalRevenue() }}€</h2>
                  <small>Total généré</small>
                </div>
                <i class="fas fa-euro-sign fa-2x opacity-50"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Barre de contrôle -->
      <div class="row mb-4">
        <div class="col">
          <div class="card">
            <div class="card-body">
              <div class="row align-items-center">
                <div class="col-md-6">
                  <div class="input-group">
                    <input type="text" 
                           class="form-control" 
                           placeholder="Rechercher un événement..." 
                           [(ngModel)]="searchTerm"
                           (input)="filterEvents()">
                    <button class="btn btn-outline-warning">
                      <i class="fas fa-search"></i>
                    </button>
                  </div>
                </div>
                <div class="col-md-6 text-end">
                  <div class="btn-group">
                    <button class="btn btn-outline-warning" 
                            [class.active]="filterStatus === 'all'"
                            (click)="setFilter('all')">
                      Tous
                    </button>
                    <button class="btn btn-outline-success" 
                            [class.active]="filterStatus === 'active'"
                            (click)="setFilter('active')">
                      Actifs
                    </button>
                    <button class="btn btn-outline-info" 
                            [class.active]="filterStatus === 'upcoming'"
                            (click)="setFilter('upcoming')">
                      À venir
                    </button>
                    <button class="btn btn-outline-secondary" 
                            [class.active]="filterStatus === 'completed'"
                            (click)="setFilter('completed')">
                      Terminés
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tableau des événements -->
      <div class="card">
        <div class="card-header bg-dark text-white">
          <h5 class="mb-0">
            <i class="fas fa-list me-2"></i>
            Liste des événements
            <span class="badge bg-warning ms-2">{{ filteredEvents.length }}</span>
          </h5>
        </div>
        
        <div class="table-responsive">
          <table class="table table-hover mb-0">
            <thead class="table-warning">
              <tr>
                <th width="250">Événement</th>
                <th>Date</th>
                <th>Lieu</th>
                <th>Statut</th>
                <th>Participants</th>
                <th>Revenus</th>
                <th width="150">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let event of filteredEvents" class="align-middle">
                <td>
                  <div class="d-flex align-items-center">
                    <div class="me-3">
                      <div class="event-icon bg-warning bg-opacity-10 rounded-circle p-2">
                        <i class="fas fa-calendar text-warning"></i>
                      </div>
                    </div>
                    <div>
                      <strong class="d-block">{{ event.title }}</strong>
                      <small class="text-muted">{{ event.category }}</small>
                    </div>
                  </div>
                </td>
                <td>
                  <strong>{{ formatDate(event.date) }}</strong><br>
                  <small class="text-muted">{{ formatTime(event.date) }}</small>
                </td>
                <td>{{ event.location }}</td>
                <td>
                  <span class="badge" [ngClass]="getStatusClass(event.status)">
                    {{ getStatusText(event.status) }}
                  </span>
                </td>
                <td>
                  <div class="d-flex align-items-center">
                    <div class="progress flex-grow-1 me-2" style="height: 6px;">
                      <div class="progress-bar bg-success" 
                           [style.width]="getParticipationPercentage(event) + '%'">
                      </div>
                    </div>
                    <span>{{ event.participants }}/{{ event.maxParticipants }}</span>
                  </div>
                </td>
                <td>
                  <strong class="text-success">{{ event.revenue }}€</strong>
                </td>
                <td>
                  <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary" 
                            [routerLink]="['/org/events', event.id, 'parts']"
                            title="Voir les participants">
                      <i class="fas fa-users"></i>
                    </button>
                    <button class="btn btn-outline-warning" 
                            [routerLink]="['/org/events', event.id, 'edit']"
                            title="Modifier">
                      <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-outline-info" 
                            (click)="viewEventDetails(event)"
                            title="Détails">
                      <i class="fas fa-chart-bar"></i>
                    </button>
                    <button class="btn btn-outline-danger" 
                            (click)="deleteEvent(event.id)"
                            title="Supprimer">
                      <i class="fas fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div *ngIf="filteredEvents.length === 0" class="text-center py-5">
          <i class="fas fa-calendar-times fa-3x text-muted mb-3"></i>
          <h5>Aucun événement trouvé</h5>
          <p class="text-muted">Commencez par créer votre premier événement</p>
          <a routerLink="/org/events/new" class="btn btn-warning">
            <i class="fas fa-plus me-2"></i>Créer un événement
          </a>
        </div>
      </div>

      <!-- Modal de détails -->
      <div *ngIf="selectedEvent" class="modal fade show d-block" style="background: rgba(0,0,0,0.5)" 
           (click)="closeModal()">
        <div class="modal-dialog modal-lg" (click)="$event.stopPropagation()">
          <div class="modal-content">
            <div class="modal-header bg-warning text-dark">
              <h5 class="modal-title">
                <i class="fas fa-chart-bar me-2"></i>
                Détails de l'événement
              </h5>
              <button type="button" class="btn-close" (click)="closeModal()"></button>
            </div>
            <div class="modal-body">
              <div class="row">
                <div class="col-md-6">
                  <h4>{{ selectedEvent.title }}</h4>
                  <p class="text-muted">{{ selectedEvent.category }}</p>
                  
                  <div class="mb-3">
                    <h6>Informations</h6>
                    <p><i class="fas fa-calendar me-2 text-warning"></i> {{ formatDate(selectedEvent.date) }}</p>
                    <p><i class="fas fa-clock me-2 text-warning"></i> {{ formatTime(selectedEvent.date) }}</p>
                    <p><i class="fas fa-map-marker-alt me-2 text-warning"></i> {{ selectedEvent.location }}</p>
                  </div>
                </div>
                
                <div class="col-md-6">
                  <h6>Statistiques</h6>
                  <div class="row">
                    <div class="col-6">
                      <div class="card bg-light mb-2">
                        <div class="card-body text-center p-2">
                          <div class="h4 mb-0">{{ selectedEvent.participants }}</div>
                          <small>Participants</small>
                        </div>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="card bg-light mb-2">
                        <div class="card-body text-center p-2">
                          <div class="h4 mb-0">{{ getParticipationPercentage(selectedEvent) }}%</div>
                          <small>Taux de remplissage</small>
                        </div>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="card bg-light mb-2">
                        <div class="card-body text-center p-2">
                          <div class="h4 mb-0">{{ selectedEvent.revenue }}€</div>
                          <small>Revenus</small>
                        </div>
                      </div>
                    </div>
                    <div class="col-6">
                      <div class="card bg-light mb-2">
                        <div class="card-body text-center p-2">
                          <div class="h4 mb-0">{{ getAverageRevenue(selectedEvent) }}€</div>
                          <small>Moyenne/participant</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="mt-4">
                <h6>Actions rapides</h6>
                <div class="d-flex gap-2">
                  <button class="btn btn-outline-warning">
                    <i class="fas fa-envelope me-2"></i>Envoyer un rappel
                  </button>
                  <button class="btn btn-outline-success">
                    <i class="fas fa-file-export me-2"></i>Exporter la liste
                  </button>
                  <button class="btn btn-outline-primary">
                    <i class="fas fa-qrcode me-2"></i>Générer QR Code
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .bg-gradient-warning { background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%); }
    .bg-gradient-success { background: linear-gradient(135deg, #28a745 0%, #20c997 100%); }
    .bg-gradient-info { background: linear-gradient(135deg, #17a2b8 0%, #0dcaf0 100%); }
    .bg-gradient-danger { background: linear-gradient(135deg, #dc3545 0%, #fd7e14 100%); }
    
    .btn-group .btn.active {
      background-color: #ffc107;
      border-color: #ffc107;
      color: #000;
    }
    
    .event-icon {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .table-hover tbody tr:hover {
      background-color: rgba(255, 193, 7, 0.05);
      cursor: pointer;
    }
    
    .progress {
      border-radius: 10px;
    }
    
    .modal-content {
      border-radius: 15px;
      border: none;
      box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    }
    
    .card {
      border: none;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }
  `]
})
export class EventsComponent implements OnInit {
  events: OrganizerEvent[] = [];
  filteredEvents: OrganizerEvent[] = [];
  searchTerm = '';
  filterStatus = 'all';
  selectedEvent: OrganizerEvent | null = null;

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    // Données de démonstration
    this.events = [
      {
        id: 1,
        title: 'Conférence Tech 2024',
        date: '2024-12-20T10:00:00',
        location: 'Paris, France',
        category: 'Conférence',
        status: 'active',
        participants: 150,
        maxParticipants: 200,
        revenue: 7500
      },
      {
        id: 2,
        title: 'Workshop IA & Machine Learning',
        date: '2024-12-22T14:00:00',
        location: 'Lyon, France',
        category: 'Atelier',
        status: 'upcoming',
        participants: 45,
        maxParticipants: 50,
        revenue: 2250
      },
      {
        id: 3,
        title: 'Startup Networking Event',
        date: '2024-12-25T18:00:00',
        location: 'Bordeaux, France',
        category: 'Rencontre',
        status: 'upcoming',
        participants: 75,
        maxParticipants: 100,
        revenue: 0
      },
      {
        id: 4,
        title: 'Séminaire DevOps',
        date: '2024-11-28T09:00:00',
        location: 'Nantes, France',
        category: 'Séminaire',
        status: 'completed',
        participants: 30,
        maxParticipants: 40,
        revenue: 750
      },
      {
        id: 5,
        title: 'Formation Angular Avancé',
        date: '2025-01-05T09:00:00',
        location: 'Lille, France',
        category: 'Formation',
        status: 'upcoming',
        participants: 25,
        maxParticipants: 30,
        revenue: 3000
      }
    ];
    
    this.filteredEvents = [...this.events];
  }

  filterEvents(): void {
    this.filteredEvents = this.events.filter(event => {
      const matchesSearch = !this.searchTerm || 
        event.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesStatus = this.filterStatus === 'all' || 
        (this.filterStatus === 'active' && event.status === 'active') ||
        (this.filterStatus === 'upcoming' && event.status === 'upcoming') ||
        (this.filterStatus === 'completed' && event.status === 'completed');
      
      return matchesSearch && matchesStatus;
    });
  }

  setFilter(status: string): void {
    this.filterStatus = status;
    this.filterEvents();
  }

  getTotalEvents(): number {
    return this.events.length;
  }

  getActiveEvents(): number {
    return this.events.filter(e => e.status === 'active').length;
  }

  getTotalParticipants(): number {
    return this.events.reduce((sum, e) => sum + e.participants, 0);
  }

  getTotalRevenue(): number {
    return this.events.reduce((sum, e) => sum + e.revenue, 0);
  }

  getParticipationPercentage(event: OrganizerEvent): number {
    return Math.round((event.participants / event.maxParticipants) * 100);
  }

  getAverageRevenue(event: OrganizerEvent): number {
    return event.participants > 0 ? Math.round(event.revenue / event.participants) : 0;
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'active': return 'bg-success';
      case 'upcoming': return 'bg-warning';
      case 'completed': return 'bg-secondary';
      default: return 'bg-info';
    }
  }

  getStatusText(status: string): string {
    switch(status) {
      case 'active': return 'Actif';
      case 'upcoming': return 'À venir';
      case 'completed': return 'Terminé';
      default: return status;
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  formatTime(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  viewEventDetails(event: OrganizerEvent): void {
    this.selectedEvent = event;
  }

  closeModal(): void {
    this.selectedEvent = null;
  }

  deleteEvent(eventId: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      this.events = this.events.filter(e => e.id !== eventId);
      this.filterEvents();
    }
  }
}
