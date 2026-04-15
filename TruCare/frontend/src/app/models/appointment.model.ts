import { User } from './user.model';
import { Doctor } from './doctor.model';

/**
 * Appointment status type
 */
export type AppointmentStatus = 'booked' | 'completed' | 'cancelled';

/**
 * Appointment interface matching backend Appointment model
 */
export interface Appointment {
  id: number;
  user_id: number;
  doctor_id: number;
  appointment_date: string;
  status: AppointmentStatus;
  symptoms?: string;
  notes?: string;
  created_at: string;
  user: User;
  doctor: Doctor;
}

/**
 * Appointment create request
 */
export interface AppointmentCreate {
  doctor_id: number;
  appointment_date: string;
  symptoms?: string;
}

/**
 * Appointment update request
 */
export interface AppointmentUpdate {
  appointment_date?: string;
  status?: AppointmentStatus;
  symptoms?: string;
  notes?: string;
}
