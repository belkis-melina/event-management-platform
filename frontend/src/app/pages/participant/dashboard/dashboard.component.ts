import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EventService } from '../../../services/event.service';
import { Event } from '../../../shared/types';

@Component({
  selector: 'app-participant-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  upcomingEvents: Event[] = [];
  myRegistrations: any[] = [];
  isLoading = true;

  constructor(private eventService: EventService) {
    console.log("CHARGEMENT DASHBOARD PARTICIPANT !");
  }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading = true;

    this.eventService.getAllEvents().subscribe({
      next: (events: Event[]) => {
        this.upcomingEvents = events.slice(0, 3);
        this.loadMyRegistrations();
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  loadMyRegistrations(): void {
    this.myRegistrations = [
      { eventTitle: 'Tech Conference 2024', date: '2024-12-20', status: 'confirmed' },
      { eventTitle: 'Startup Networking', date: '2024-12-22', status: 'pending' }
    ];
    this.isLoading = false;
  }

  formatDate(dateString: string): string {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  }

  getStatusBadgeClass(status: string): string {
    switch(status) {
      case 'confirmed': return 'bg-success';
      case 'pending': return 'bg-warning';
      case 'cancelled': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}
