import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Doctor, DoctorRequest } from '../models/doctor.model';
import { MessageResponse } from '../models/admin.model';

/**
 * Doctor Service
 * Handles all doctor-related API calls
 */
@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  private apiUrl = `${environment.apiUrl}/doctors`;

  constructor(private http: HttpClient) { }

  /**
   * Get all doctors
   */
  getDoctors(skip: number = 0, limit: number = 100): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(`${this.apiUrl}?skip=${skip}&limit=${limit}`);
  }

  /**
   * Get doctor by ID
   */
  getDoctor(id: number): Observable<Doctor> {
    return this.http.get<Doctor>(`${this.apiUrl}/${id}`);
  }

  /**
   * Create new doctor (Admin only)
   */
  createDoctor(doctor: DoctorRequest): Observable<Doctor> {
    return this.http.post<Doctor>(this.apiUrl, doctor);
  }

  /**
   * Update doctor (Admin only)
   */
  updateDoctor(id: number, doctor: Partial<DoctorRequest>): Observable<Doctor> {
    return this.http.put<Doctor>(`${this.apiUrl}/${id}`, doctor);
  }

  /**
   * Delete doctor (Admin only)
   */
  deleteDoctor(id: number): Observable<MessageResponse> {
    return this.http.delete<MessageResponse>(`${this.apiUrl}/${id}`);
  }
}
