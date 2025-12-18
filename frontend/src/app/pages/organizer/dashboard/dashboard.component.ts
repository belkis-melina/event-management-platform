import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface OrganizerEvent {
  id: number;
  title: string;
  date: string;
  location: string;
  participants: number;
  maxParticipants: number;
  status: string;
}

@Component({
  selector: 'app-organizer-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class OrganizerDashboardComponent implements OnInit {
  upcomingEvents: OrganizerEvent[] = [];
  recentRegistrations: any[] = [];
  isLoading = true;
  stats = {
    totalEvents: 0,
    totalParticipants: 0,
    upcomingEvents: 0,
    revenue: 0
  };

  constructor() { 
    console.log("CHARGEMENT DASHBOARD ORGANISATEUR !");
  }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading = true;

    setTimeout(() => {
      this.upcomingEvents = [
        {
          id: 1,
          title: 'Conférence Tech 2024',
          date: '2024-12-20',
          location: 'Centre des Congrès',
          participants: 150,
          maxParticipants: 200,
          status: 'active'
        },
        {
          id: 2,
          title: 'Réseautage Startups',
          date: '2024-12-22',
          location: 'Hub Innovation',
          participants: 75,
          maxParticipants: 100,
          status: 'upcoming'
        }
      ];

      this.recentRegistrations = [
        { name: 'Jean Dupont', event: 'Conférence Tech', date: '2024-12-18' },
        { name: 'Marie Martin', event: 'Réseautage Startups', date: '2024-12-17' }
      ];

      this.stats = {
        totalEvents: 5,
        totalParticipants: 325,
        upcomingEvents: 2,
        revenue: 5000
      };

      this.isLoading = false;
    }, 1000);
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  getStatusBadgeClass(status: string): string {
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
}
