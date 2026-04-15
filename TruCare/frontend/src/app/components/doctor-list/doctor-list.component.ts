import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { DoctorService } from '../../services/doctor.service';
import { Doctor } from '../../models/doctor.model';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-doctor-list',
  templateUrl: './doctor-list.component.html',
  styleUrls: ['./doctor-list.component.scss']
})
export class DoctorListComponent implements OnInit {
  doctors: Doctor[] = [];
  isLoading = true;
  backendUrl = environment.apiUrl.replace('/api', ''); // Base URL without /api
  
  @ViewChild('awardsDialog') awardsDialog!: TemplateRef<any>;

  constructor(
    private doctorService: DoctorService,
    private router: Router,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors(): void {
    this.isLoading = true;
    this.doctorService.getDoctors().subscribe({
      next: (doctors) => {
        this.doctors = doctors;
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        this.snackBar.open('Failed to load doctors', 'Close', { duration: 3000 });
      }
    });
  }

  getImageUrl(imageUrl: string | null | undefined): string {
    if (!imageUrl) {
      return 'assets/default-doctor.jpg';
    }
    // If the image URL already starts with http, return it as is
    if (imageUrl.startsWith('http')) {
      return imageUrl;
    }
    // Otherwise, prepend the backend URL
    return `${this.backendUrl}/${imageUrl}`;
  }

  bookAppointment(doctorId: number): void {
    this.router.navigate(['/book-appointment', doctorId]);
  }

  viewAwards(doctor: Doctor): void {
    this.dialog.open(this.awardsDialog, {
      width: '800px',
      maxWidth: '95vw',
      data: { doctor }
    });
  }
}
