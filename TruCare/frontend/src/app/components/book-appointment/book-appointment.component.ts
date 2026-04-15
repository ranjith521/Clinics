import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DoctorService } from '../../services/doctor.service';
import { AppointmentService } from '../../services/appointment.service';
import { Doctor } from '../../models/doctor.model';

@Component({
  selector: 'app-book-appointment',
  templateUrl: './book-appointment.component.html',
  styleUrls: ['./book-appointment.component.scss']
})
export class BookAppointmentComponent implements OnInit {
  appointmentForm: FormGroup;
  doctor: Doctor | null = null;
  isLoading = false;
  minDate = new Date();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private doctorService: DoctorService,
    private appointmentService: AppointmentService,
    private snackBar: MatSnackBar
  ) {
    this.appointmentForm = this.fb.group({
      appointment_date: ['', Validators.required],
      appointment_time: ['', Validators.required],
      symptoms: ['']
    });
  }

  ngOnInit(): void {
    const doctorId = Number(this.route.snapshot.paramMap.get('doctorId'));
    if (doctorId) {
      this.loadDoctor(doctorId);
    }
  }

  loadDoctor(id: number): void {
    this.doctorService.getDoctor(id).subscribe({
      next: (doctor) => {
        this.doctor = doctor;
      },
      error: (error) => {
        this.snackBar.open('Doctor not found', 'Close', { duration: 3000 });
        this.router.navigate(['/doctors']);
      }
    });
  }

  onSubmit(): void {
    if (this.appointmentForm.valid && this.doctor) {
      this.isLoading = true;
      
      // Combine date and time
      const date = this.appointmentForm.value.appointment_date;
      const time = this.appointmentForm.value.appointment_time;
      const dateTime = new Date(date);
      const [hours, minutes] = time.split(':');
      dateTime.setHours(parseInt(hours), parseInt(minutes));

      const appointmentData = {
        doctor_id: this.doctor.id,
        appointment_date: dateTime.toISOString(),
        symptoms: this.appointmentForm.value.symptoms
      };

      this.appointmentService.createAppointment(appointmentData).subscribe({
        next: (appointment) => {
          this.snackBar.open('Appointment booked successfully!', 'Close', { 
            duration: 3000 
          });
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.isLoading = false;
          this.snackBar.open(
            error.error?.detail || 'Failed to book appointment',
            'Close',
            { duration: 5000 }
          );
        }
      });
    }
  }
}
