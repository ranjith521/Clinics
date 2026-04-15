/**
 * Medical Record interface matching backend MedicalRecord model
 */
export interface MedicalRecord {
  id: number;
  user_id: number;
  file_name: string;
  file_path: string;
  file_type?: string;
  file_size?: number;
  description?: string;
  uploaded_at: string;
}

/**
 * Medical record upload request
 */
export interface MedicalRecordUpload {
  file: File;
  description?: string;
}
