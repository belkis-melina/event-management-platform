// Types partagés pour toute l'application

// Interface basée sur ce que votre API retourne réellement
export interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  // Propriétés optionnelles qui pourraient manquer
  description?: string;
  maxParticipants?: number;
  currentParticipants?: number;
  organizerId?: number;
  organizerName?: string;
  category?: string;
  price?: number;
  imageUrl?: string;
}

export interface User {
  id?: number;
  email: string;
  role: string;
  token?: string;
}

export interface Registration {
  id?: number;
  eventId: number;
  userId: number;
  registrationDate: string;
  eventTitle?: string;
  eventDate?: string;
  status?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  role: string;
  userId?: number;
}
