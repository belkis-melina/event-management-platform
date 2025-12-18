import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventService, Event } from './services/event.service';

@Component({
  selector: 'app-api-test',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-5">
      <h2>API Test Page</h2>
      
      <div class="card mb-4">
        <div class="card-header">
          <h4>Event Service Connection Test</h4>
        </div>
        <div class="card-body">
          <button class="btn btn-primary me-2" (click)="testConnection()">
            Test Connection
          </button>
          <button class="btn btn-success" (click)="loadEvents()">
            Load Events
          </button>
          
          @if (testResult) {
            <div class="alert alert-info mt-3">
              <strong>Test Result:</strong> {{ testResult }}
            </div>
          }
        </div>
      </div>
      
      @if (events.length > 0) {
        <div class="card">
          <div class="card-header">
            <h4>Events from API ({{ events.length }} found)</h4>
          </div>
          <div class="card-body">
            <div class="table-responsive">
              <table class="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Date</th>
                    <th>Location</th>
                    <th>Category</th>
                    <th>Participants</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  @for (event of events; track event.id) {
                    <tr>
                      <td>{{ event.id }}</td>
                      <td><strong>{{ event.title }}</strong></td>
                      <td>{{ event.date }}</td>
                      <td>{{ event.location }}</td>
                      <td>
                        <span class="badge bg-primary">{{ event.category || 'N/A' }}</span>
                      </td>
                      <td>
                        {{ event.currentParticipants || 0 }}/{{ event.maxParticipants || 0 }}
                      </td>
                      <td>
                        <small class="text-muted">{{ event.description?.substring(0, 50) || 'No description' }}...</small>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
            
            <div class="mt-3">
              <h5>Raw Data from API:</h5>
              <pre class="bg-light p-3">{{ events | json }}</pre>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: []
})
export class ApiTestComponent implements OnInit {
  testResult: string = '';
  events: Event[] = [];

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  testConnection(): void {
    this.eventService.testConnection().subscribe({
      next: (result: string) => {
        this.testResult = result;
      },
      error: (error: any) => {
        this.testResult = 'Error: ' + error.message;
      }
    });
  }

  loadEvents(): void {
    this.eventService.getAllEvents().subscribe({
      next: (events: Event[]) => {
        this.events = events;
        console.log('Events loaded:', events);
      },
      error: (error: any) => {
        console.error('Error loading events:', error);
        this.testResult = 'Error loading events: ' + error.message;
      }
    });
  }
}

