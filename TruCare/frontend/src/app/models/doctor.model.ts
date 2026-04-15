/**
 * Doctor interface matching backend Doctor model
 */
export interface Doctor {
  id: number;
  name: string;
  specialization: string;
  experience: number;
  qualification?: string;
  email?: string;
  phone?: string;
  availability?: string;
  consultation_fee: number;
  image_url?: string;
  created_at: string;
}

/**
 * Doctor create/update request
 */
export interface DoctorRequest {
  name: string;
  specialization: string;
  experience: number;
  qualification?: string;
  email?: string;
  phone?: string;
  availability?: string;
  consultation_fee?: number;
  image_url?: string;
}
