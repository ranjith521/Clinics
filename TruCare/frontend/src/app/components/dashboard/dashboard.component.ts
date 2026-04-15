import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { AppointmentService } from '../../services/appointment.service';
import { MedicalRecordService } from '../../services/medical-record.service';
import { Appointment } from '../../models/appointment.model';
import { MedicalRecord } from '../../models/medical-record.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  appointments: Appointment[] = [];
  medicalRecords: MedicalRecord[] = [];
  isLoadingAppointments = true;
  isLoadingRecords = true;
  displayedColumns = ['doctor', 'date', 'status', 'actions'];
  recordColumns = ['file_name', 'uploaded_at', 'actions'];
  dataSource = new MatTableDataSource<Appointment>();
  recordsDataSource = new MatTableDataSource<MedicalRecord>();

  constructor(
    private appointmentService: AppointmentService,
    private medicalRecordService: MedicalRecordService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadAppointments();
    this.loadMedicalRecords();
  }

  loadAppointments(): void {
    this.isLoadingAppointments = true;
    this.appointmentService.getMyAppointments().subscribe({
      next: (appointments) => {
        this.appointments = appointments;
        this.dataSource.data = appointments;
        this.isLoadingAppointments = false;
      },
      error: (error) => {
        this.isLoadingAppointments = false;
        this.snackBar.open('Failed to load appointments', 'Close', { duration: 3000 });
      }
    });
  }

  loadMedicalRecords(): void {
    this.isLoadingRecords = true;
    this.medicalRecordService.getMyRecords().subscribe({
      next: (records) => {
        this.medicalRecords = records;
        this.recordsDataSource.data = records;
        this.isLoadingRecords = false;
      },
      error: (error) => {
        this.isLoadingRecords = false;
        this.snackBar.open('Failed to load medical records', 'Close', { duration: 3000 });
      }
    });
  }

  cancelAppointment(appointmentId: number): void {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      this.appointmentService.cancelAppointment(appointmentId).subscribe({
        next: () => {
          this.snackBar.open('Appointment cancelled', 'Close', { duration: 3000 });
          this.loadAppointments();
        },
        error: (error) => {
          this.snackBar.open('Failed to cancel appointment', 'Close', { duration: 3000 });
        }
      });
    }
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.uploadFile(file);
    }
  }

  uploadFile(file: File): void {
    this.medicalRecordService.uploadRecord(file, '').subscribe({
      next: () => {
        this.snackBar.open('File uploaded successfully', 'Close', { duration: 3000 });
        this.loadMedicalRecords();
      },
      error: (error) => {
        this.snackBar.open('Failed to upload file', 'Close', { duration: 3000 });
      }
    });
  }

  downloadRecord(recordId: number): void {
    this.medicalRecordService.downloadRecord(recordId).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'medical-record';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        this.snackBar.open('Failed to download file', 'Close', { duration: 3000 });
      }
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'booked': return 'primary';
      case 'completed': return 'accent';
      case 'cancelled': return 'warn';
      default: return '';
    }
  }
}
