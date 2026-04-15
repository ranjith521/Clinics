import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Appointment, AppointmentCreate, AppointmentUpdate } from '../models/appointment.model';
import { MessageResponse } from '../models/admin.model';

/**
 * Appointment Service
 * Handles all appointment-related API calls
 */
@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private apiUrl = `${environment.apiUrl}/appointments`;

  constructor(private http: HttpClient) { }

  /**
   * Get all appointments (Admin only)
   */
  getAllAppointments(skip: number = 0, limit: number = 100): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}?skip=${skip}&limit=${limit}`);
  }

  /**
   * Get appointments for specific user
   */
  getUserAppointments(userId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}/user/${userId}`);
  }

  /**
   * Get current user's appointments
   */
  getMyAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.apiUrl}/my-appointments`);
  }

  /**
   * Create new appointment
   */
  createAppointment(appointment: AppointmentCreate): Observable<Appointment> {
    return this.http.post<Appointment>(this.apiUrl, appointment);
  }

  /**
   * Update appointment
   */
  updateAppointment(id: number, appointment: AppointmentUpdate): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.apiUrl}/${id}`, appointment);
  }

  /**
   * Cancel appointment
   */
  cancelAppointment(id: number): Observable<MessageResponse> {
    return this.http.delete<MessageResponse>(`${this.apiUrl}/${id}`);
  }
}
