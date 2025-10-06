import { authAPI } from './api';

export interface User {
  user_id: number;
  name: string;
  email: string;
  phone?: string;
  role: 'LAB_ADMIN' | 'LAB_STAFF' | 'LAB_BOY' | 'HOSPITAL_USER' | 'PATIENT';
  lab_id?: number;
  hospital_id?: number;
  is_active: boolean;
  created_at: string;
  updated_at?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export const login = async (email: string, password: string) => {
  try {
    const response = await authAPI.login(email, password);
    const { access_token } = response.data;
    
    localStorage.setItem('access_token', access_token);
    
    // Get user info
    const userResponse = await authAPI.getMe();
    const user = userResponse.data;
    
    return { user, token: access_token };
  } catch (error) {
    throw error;
  }
};

export const logout = () => {
  localStorage.removeItem('access_token');
  window.location.href = '/login';
};

export const getCurrentUser = async (): Promise<User | null> => {
  try {
    const token = localStorage.getItem('access_token');
    if (!token) return null;
    
    const response = await authAPI.getMe();
    return response.data;
  } catch (error) {
    localStorage.removeItem('access_token');
    return null;
  }
};

export const hasRole = (user: User | null, roles: string[]): boolean => {
  if (!user) return false;
  return roles.includes(user.role);
};

export const isLabAdmin = (user: User | null): boolean => {
  return hasRole(user, ['LAB_ADMIN']);
};

export const isLabStaff = (user: User | null): boolean => {
  return hasRole(user, ['LAB_ADMIN', 'LAB_STAFF']);
};

export const isHospitalUser = (user: User | null): boolean => {
  return hasRole(user, ['HOSPITAL_USER']);
};
