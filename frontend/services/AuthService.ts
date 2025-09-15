import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, UserRole, DEMO_USERS, DEMO_CREDENTIALS } from '../types/auth';

const STORAGE_KEYS = {
  USER: 'user',
  AUTH_TOKEN: 'auth_token',
};

export class AuthService {
  static async login(email: string, password: string): Promise<User> {
    // Demo authentication - replace with real API call
    const credentials = Object.values(DEMO_CREDENTIALS).find(
      cred => cred.email === email && cred.password === password
    );

    if (!credentials) {
      throw new Error('Invalid credentials');
    }

    const user = Object.values(DEMO_USERS).find(u => u.email === email);
    if (!user) {
      throw new Error('User not found');
    }

    // Store user data
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, 'demo_token_' + user.id);

    return user;
  }

  static async register(email: string, password: string, name: string, role: UserRole): Promise<User> {
    // Demo registration - replace with real API call
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      role,
    };

    // Store user data
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
    await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, 'demo_token_' + newUser.id);

    return newUser;
  }

  static async logout(): Promise<void> {
    await AsyncStorage.multiRemove([STORAGE_KEYS.USER, STORAGE_KEYS.AUTH_TOKEN]);
  }

  static async getCurrentUser(): Promise<User | null> {
    try {
      const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error getting current user:', error);
      return null;
    }
  }

  static async isAuthenticated(): Promise<boolean> {
    try {
      const token = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
      return !!token;
    } catch (error) {
      console.error('Error checking authentication:', error);
      return false;
    }
  }
}
