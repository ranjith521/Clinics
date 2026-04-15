/**
 * Admin dashboard statistics
 */
export interface DashboardStats {
  total_users: number;
  total_doctors: number;
  total_appointments: number;
  total_today_appointments: number;
  pending_appointments: number;
  completed_appointments: number;
  cancelled_appointments: number;
}

/**
 * Generic API message response
 */
export interface MessageResponse {
  message: string;
}
