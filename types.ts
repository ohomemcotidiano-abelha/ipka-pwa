
export enum ContentType {
  COURSE = 'COURSE',
  SEMINAR = 'SEMINAR',
  BOOK = 'BOOK',
  ARTICLE = 'ARTICLE',
  INSTAGRAM = 'INSTAGRAM',
  MOVIE = 'MOVIE'
}

export type UserCategory = 'student' | 'patient' | 'user';
export type HealthStatus = 'green' | 'yellow' | 'red';

export interface PsychicMap {
  conscious: number; 
  preconscious: number;
  unconscious: number;
}

export interface User {
  name: string;
  fullName?: string;
  role: 'admin' | 'client';
  avatar: string;
  email?: string;
  address?: string;
  bio?: string;
  interests?: string[];
  subscriptionPlan?: 'Free' | 'Percurso' | 'Divan';
}

export interface Client {
  id: string;
  name: string;
  email: string;
  plan: string;
  category: UserCategory;
  health: HealthStatus;
  lastSession: string;
  status: string;
  totalSpent: number;
  rescheduleCount: number;
  birthday: string;
  loyaltyPoints: number;
  interests: string[];
}

export interface AppState {
  view: 'dashboard' | 'trails' | 'crm' | 'store' | 'admin-insights' | 'scheduling' | 'external-portal' | 'profile';
  isAuthenticated: boolean;
}
