export type UserRole = 'owner' | 'scientist' | 'customer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Demo users for different roles
export const DEMO_USERS: Record<UserRole, User> = {
  owner: {
    id: '1',
    email: 'owner@example.com',
    name: 'App Owner',
    role: 'owner',
  },
  scientist: {
    id: '2',
    email: 'scientist@example.com',
    name: 'Dr. Sarah Johnson',
    role: 'scientist',
  },
  customer: {
    id: '3',
    email: 'customer@example.com',
    name: 'John Customer',
    role: 'customer',
  },
};

export const DEMO_CREDENTIALS = {
  owner: { email: 'owner@example.com', password: 'owner123' },
  scientist: { email: 'scientist@example.com', password: 'scientist123' },
  customer: { email: 'customer@example.com', password: 'customer123' },
};
