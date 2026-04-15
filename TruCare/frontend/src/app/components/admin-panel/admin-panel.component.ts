import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { DoctorService } from '../../services/doctor.service';
import { AdminService } from '../../services/admin.service';
import { AppointmentService } from '../../services/appointment.service';
import { Doctor, DoctorRequest } from '../../models/doctor.model';
import { DashboardStats } from '../../models/admin.model';
import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-admin-panel',
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.scss']
})
export class AdminPanelComponent implements OnInit {
  stats: DashboardStats | null = null;
  doctors: Doctor[] = [];
  appointments: Appointment[] = [];
  doctorForm: FormGroup;
  isEditMode = false;
  editingDoctorId: number | null = null;
  doctorColumns = ['name', 'specialization', 'experience', 'fee', 'actions'];
  appointmentColumns = ['patient', 'doctor', 'date', 'status'];
  doctorDataSource = new MatTableDataSource<Doctor>();
  appointmentDataSource = new MatTableDataSource<Appointment>();

  constructor(
    private fb: FormBuilder,
    private doctorService: DoctorService,
    private adminService: AdminService,
    private appointmentService: AppointmentService,
    private snackBar: MatSnackBar
  ) {
    this.doctorForm = this.fb.group({
      name: ['', Validators.required],
      specialization: ['', Validators.required],
      experience: [0, [Validators.required, Validators.min(0)]],
      qualification: [''],
      email: ['', Validators.email],
      phone: [''],
      availability: [''],
      consultation_fee: [500, [Validators.required, Validators.min(0)]],
      image_url: ['']
    });
  }

  ngOnInit(): void {
    this.loadStats();
    this.loadDoctors();
    this.loadAppointments();
  }

  loadStats(): void {
    this.adminService.getDashboardStats().subscribe({
      next: (stats) => {
        this.stats = stats;
      },
      error: (error) => {
        this.snackBar.open('Failed to load dashboard stats', 'Close', { duration: 3000 });
      }
    });
  }

  loadDoctors(): void {
    this.doctorService.getDoctors().subscribe({
      next: (doctors) => {
        this.doctors = doctors;
        this.doctorDataSource.data = doctors;
      },
      error: (error) => {
        this.snackBar.open('Failed to load doctors', 'Close', { duration: 3000 });
      }
    });
  }

  loadAppointments(): void {
    this.appointmentService.getAllAppointments().subscribe({
      next: (appointments) => {
        this.appointments = appointments;
        this.appointmentDataSource.data = appointments;
      },
      error: (error) => {
        this.snackBar.open('Failed to load appointments', 'Close', { duration: 3000 });
      }
    });
  }

  onSubmitDoctor(): void {
    if (this.doctorForm.valid) {
      const doctorData: DoctorRequest = this.doctorForm.value;

      if (this.isEditMode && this.editingDoctorId) {
        this.doctorService.updateDoctor(this.editingDoctorId, doctorData).subscribe({
          next: () => {
            this.snackBar.open('Doctor updated successfully', 'Close', { duration: 3000 });
            this.resetForm();
            this.loadDoctors();
          },
          error: (error) => {
            this.snackBar.open('Failed to update doctor', 'Close', { duration: 3000 });
          }
        });
      } else {
        this.doctorService.createDoctor(doctorData).subscribe({
          next: () => {
            this.snackBar.open('Doctor added successfully', 'Close', { duration: 3000 });
            this.resetForm();
            this.loadDoctors();
          },
          error: (error) => {
            this.snackBar.open('Failed to add doctor', 'Close', { duration: 3000 });
          }
        });
      }
    }
  }

  editDoctor(doctor: Doctor): void {
    this.isEditMode = true;
    this.editingDoctorId = doctor.id;
    this.doctorForm.patchValue(doctor);
  }

  deleteDoctor(doctorId: number): void {
    if (confirm('Are you sure you want to delete this doctor?')) {
      this.doctorService.deleteDoctor(doctorId).subscribe({
        next: () => {
          this.snackBar.open('Doctor deleted successfully', 'Close', { duration: 3000 });
          this.loadDoctors();
        },
        error: (error) => {
          this.snackBar.open('Failed to delete doctor', 'Close', { duration: 3000 });
        }
      });
    }
  }

  resetForm(): void {
    this.doctorForm.reset({ experience: 0, consultation_fee: 500 });
    this.isEditMode = false;
    this.editingDoctorId = null;
  }
}
