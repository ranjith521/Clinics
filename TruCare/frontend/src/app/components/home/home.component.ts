import { Component, OnInit, OnDestroy } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  currentTestimonialIndex = 0;
  private testimonialInterval: any;
  clinicName = environment.clinicName;
  clinicLocation = environment.clinicLocation;
  workingHours = environment.workingHours;
  googleMapsUrl = environment.googleMapsUrl;

  services = [
    {
      name: 'General Consultation',
      icon: 'medical_services',
      description: 'Comprehensive health checkups and consultations'
    },
    {
      name: 'Surgery',
      icon: 'healing',
      description: 'Advanced surgical procedures with expert care'
    },
    {
      name: 'Diagnostics',
      icon: 'biotech',
      description: 'State-of-the-art diagnostic services'
    },
    {
      name: 'Emergency Care',
      icon: 'emergency',
      description: '24/7 emergency medical services'
    }
  ];

  testimonials = [
    {
      name: 'Seetharam Prasad',
      rating: 5,
      review: 'Excellent experience with Dr. BVN Kumar Sureddi Sir. He is a very polite and knowledgeable doctor who understands patient problems with immense patience. The treatment I received was highly effective and handled with great care. I would highly recommend him to anyone seeking expert medical care.'
    },
    {
      name: 'Chilagani Thirupathi',
      rating: 5,
      review: 'Dr. B. V. N. Kumar Sureddi is a very kind, polite, and soft-spoken doctor. His way of understanding and treating health issues is excellent. He recommends medicines and lab tests only when they are truly necessary and avoids unnecessary treatments. His consultation fee is very reasonable and much lower compared to other doctors in Pragathi Nagar. I have also observed that at times, when we approach him just to clear doubts, he does not charge any fee at all. He is truly an ethical, patient-friendly, and trustworthy doctor.'
    },
    {
      name: 'Mohan K',
      rating: 5,
      review: 'Dr. B. V. N. Kumar Sureddi is a nice, polite, and gentle doctor. The way he analyzes and treats health problems is excellent. He does not recommend unnecessary medications or lab tests unless they are truly required. His consultation fee is minimal and much lower compared to other doctors in Pragathi Nagar. I have also noticed that sometimes he doesn\'t charge even a single rupee when we approach him just to clarify doubts during consultation.'
    },
    {
      name: 'Naidu Tirupati',
      rating: 5,
      review: 'The care I received from Dr. B. V. N. Kumar was exceptional. He listened carefully and answered all my questions and provided effective treatment. I am grateful for their professionalism and kindness. Thank you sir.'
    }
  ];

  ngOnInit(): void {
    this.startTestimonialCarousel();
  }

  ngOnDestroy(): void {
    if (this.testimonialInterval) {
      clearInterval(this.testimonialInterval);
    }
  }

  startTestimonialCarousel(): void {
    this.testimonialInterval = setInterval(() => {
      this.currentTestimonialIndex = (this.currentTestimonialIndex + 1) % this.testimonials.length;
    }, 5000); // Change testimonial every 5 seconds
  }

  openMaps(): void {
    window.open(this.googleMapsUrl, '_blank');
  }
}
