import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { MedicalRecord } from '../models/medical-record.model';
import { MessageResponse } from '../models/admin.model';

/**
 * Medical Records Service
 * Handles all medical record-related API calls
 */
@Injectable({
  providedIn: 'root'
})
export class MedicalRecordService {
  private apiUrl = `${environment.apiUrl}/medical-records`;

  constructor(private http: HttpClient) { }

  /**
   * Upload medical record
   */
  uploadRecord(file: File, description: string = ''): Observable<MedicalRecord> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('description', description);

    return this.http.post<MedicalRecord>(`${this.apiUrl}/upload`, formData);
  }

  /**
   * Get medical records for specific user
   */
  getUserRecords(userId: number): Observable<MedicalRecord[]> {
    return this.http.get<MedicalRecord[]>(`${this.apiUrl}/${userId}`);
  }

  /**
   * Get current user's medical records
   */
  getMyRecords(): Observable<MedicalRecord[]> {
    return this.http.get<MedicalRecord[]>(`${this.apiUrl}/my-records`);
  }

  /**
   * Download medical record file
   */
  downloadRecord(recordId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/download/${recordId}`, {
      responseType: 'blob'
    });
  }

  /**
   * Delete medical record
   */
  deleteRecord(recordId: number): Observable<MessageResponse> {
    return this.http.delete<MessageResponse>(`${this.apiUrl}/${recordId}`);
  }

  /**
   * Get download URL for a record
   */
  getDownloadUrl(recordId: number): string {
    return `${this.apiUrl}/download/${recordId}`;
  }
}
