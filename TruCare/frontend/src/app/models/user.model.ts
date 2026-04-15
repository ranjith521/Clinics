/**
 * User interface matching backend User model
 */
export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'patient';
  phone?: string;
  address?: string;
  created_at: string;
}

/**
 * User registration request
 */
export interface UserRegister {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'patient';
  phone?: string;
  address?: string;
}

/**
 * User login request
 */
export interface UserLogin {
  username: string;  // email
  password: string;
}

/**
 * Authentication response
 */
export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}
