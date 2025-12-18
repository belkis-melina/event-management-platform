import { EventFormComponent } from './pages/organizer/event-form/event-form.component';
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent as ParticipantDashboard } from './pages/participant/dashboard/dashboard.component';
import { ExplorerComponent } from './pages/participant/explorer/explorer.component';
import { RegistrationsComponent } from './pages/participant/registrations/registrations.component';
import { OrganizerDashboardComponent as OrganizerDashboard } from './pages/organizer/dashboard/dashboard.component';
import { EventsComponent as OrganizerEvents } from './pages/organizer/events/events.component';
import { ParticipantsComponent } from './pages/organizer/participants/participants.component';
import { DetailComponent } from './pages/public/detail/detail.component';
import { ApiTestComponent } from './api-test.component';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([
      // Public routes
      { path: '', component: HomeComponent },
      { path: 'login', component: LoginComponent },
      { path: 'events/:id', component: DetailComponent },
      { path: 'api-test', component: ApiTestComponent },
      
      // Participant routes
      { path: 'part/dash', component: ParticipantDashboard },
      { path: 'events', component: ExplorerComponent },
      { path: 'part/reg', component: RegistrationsComponent },
      
      // Organizer routes
      { path: 'org/dash', component: OrganizerDashboard },
      { path: 'org/events', component: OrganizerEvents },
      { path: 'org/events/new', component: EventFormComponent },
      { path: 'org/events/:id/edit', component: EventFormComponent },
      { path: 'org/events/:id/parts', component: ParticipantsComponent },
      
      // Redirect
      { path: '**', redirectTo: '' }
    ]),
    provideHttpClient()
  ]
};
