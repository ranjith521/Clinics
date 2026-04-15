# TruCare Clinics API Documentation

## Base URL

**Development**: `http://localhost:8000/api`  
**Production**: `https://your-domain.com/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Response Format

### Success Response
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

### Error Response
```json
{
  "detail": "Error message describing what went wrong"
}
```

## Endpoints

### 🔐 Authentication

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword",
  "phone": "+91 9876543210",
  "address": "123 Main St, Hyderabad",
  "role": "patient"
}
```

**Response**: `201 Created`
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "patient",
  "created_at": "2026-04-12T10:00:00Z"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/x-www-form-urlencoded

username=john@example.com&password=securepassword
```

**Response**: `200 OK`
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "patient"
  }
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "patient",
  "phone": "+91 9876543210",
  "created_at": "2026-04-12T10:00:00Z"
}
```

---

### 👨‍⚕️ Doctors

#### List All Doctors
```http
GET /doctors?skip=0&limit=100
```

**Response**: `200 OK`
```json
[
  {
    "id": 1,
    "name": "Dr. Rajesh Kumar",
    "specialization": "Cardiologist",
    "experience": 15,
    "qualification": "MBBS, MD (Cardiology)",
    "email": "rajesh@trucare.com",
    "phone": "+91 9876543210",
    "availability": "Mon-Fri 9AM-5PM",
    "consultation_fee": 800,
    "image_url": "https://example.com/image.jpg",
    "created_at": "2026-01-01T00:00:00Z"
  }
]
```

#### Get Doctor by ID
```http
GET /doctors/{doctor_id}
```

**Response**: `200 OK` (same format as single doctor above)

#### Create Doctor (Admin Only)
```http
POST /doctors
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Dr. Priya Sharma",
  "specialization": "Pediatrician",
  "experience": 10,
  "qualification": "MBBS, MD (Pediatrics)",
  "email": "priya@trucare.com",
  "phone": "+91 9876543211",
  "availability": "Mon-Sat 10AM-6PM",
  "consultation_fee": 600
}
```

**Response**: `201 Created`

#### Update Doctor (Admin Only)
```http
PUT /doctors/{doctor_id}
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "consultation_fee": 900,
  "availability": "Mon-Fri 8AM-4PM"
}
```

**Response**: `200 OK`

#### Delete Doctor (Admin Only)
```http
DELETE /doctors/{doctor_id}
Authorization: Bearer <admin_token>
```

**Response**: `200 OK`
```json
{
  "message": "Doctor Dr. Rajesh Kumar deleted successfully"
}
```

---

### 📅 Appointments

#### Get All Appointments (Admin Only)
```http
GET /appointments?skip=0&limit=100
Authorization: Bearer <admin_token>
```

**Response**: `200 OK`
```json
[
  {
    "id": 1,
    "user_id": 2,
    "doctor_id": 1,
    "appointment_date": "2026-04-15T14:30:00Z",
    "status": "booked",
    "symptoms": "Chest pain",
    "notes": null,
    "created_at": "2026-04-12T10:00:00Z",
    "user": { /* User object */ },
    "doctor": { /* Doctor object */ }
  }
]
```

#### Get User Appointments
```http
GET /appointments/user/{user_id}
Authorization: Bearer <token>
```

**Response**: `200 OK` (array of appointments)

#### Get My Appointments
```http
GET /appointments/my-appointments
Authorization: Bearer <token>
```

**Response**: `200 OK` (array of appointments)

#### Create Appointment
```http
POST /appointments
Authorization: Bearer <token>
Content-Type: application/json

{
  "doctor_id": 1,
  "appointment_date": "2026-04-15T14:30:00Z",
  "symptoms": "Persistent headache and fever"
}
```

**Response**: `201 Created`

**Error Responses:**
- `400 Bad Request`: Time slot already booked
- `400 Bad Request`: Cannot book appointment in the past
- `404 Not Found`: Doctor not found

#### Update Appointment
```http
PUT /appointments/{appointment_id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "completed",
  "notes": "Patient recovering well"
}
```

**Response**: `200 OK`

#### Cancel Appointment
```http
DELETE /appointments/{appointment_id}
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "message": "Appointment cancelled successfully"
}
```

---

### 📄 Medical Records

#### Upload Medical Record
```http
POST /medical-records/upload
Authorization: Bearer <token>
Content-Type: multipart/form-data

file: <binary_file>
description: "Blood test results from 2026-04-10"
```

**Response**: `201 Created`
```json
{
  "id": 1,
  "user_id": 2,
  "file_name": "blood_test.pdf",
  "file_path": "uploads/abc123.pdf",
  "file_type": "application/pdf",
  "file_size": 102400,
  "description": "Blood test results from 2026-04-10",
  "uploaded_at": "2026-04-12T10:00:00Z"
}
```

**Error Response:**
- `413 Request Entity Too Large`: File exceeds 10MB limit

#### Get User Medical Records
```http
GET /medical-records/{user_id}
Authorization: Bearer <token>
```

**Response**: `200 OK` (array of medical records)

#### Get My Medical Records
```http
GET /medical-records/my-records
Authorization: Bearer <token>
```

**Response**: `200 OK` (array of medical records)

#### Download Medical Record
```http
GET /medical-records/download/{record_id}
Authorization: Bearer <token>
```

**Response**: `200 OK` (binary file download)

#### Delete Medical Record
```http
DELETE /medical-records/{record_id}
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "message": "Medical record deleted successfully"
}
```

---

### 📊 Admin

#### Get Dashboard Statistics (Admin Only)
```http
GET /admin/dashboard
Authorization: Bearer <admin_token>
```

**Response**: `200 OK`
```json
{
  "total_users": 150,
  "total_doctors": 12,
  "total_appointments": 345,
  "total_today_appointments": 8,
  "pending_appointments": 25,
  "completed_appointments": 300,
  "cancelled_appointments": 20
}
```

#### Get All Users (Admin Only)
```http
GET /admin/users?skip=0&limit=100
Authorization: Bearer <admin_token>
```

**Response**: `200 OK` (array of users)

---

## Status Codes

| Code | Description |
|------|-------------|
| 200  | OK - Request succeeded |
| 201  | Created - Resource created successfully |
| 400  | Bad Request - Invalid input |
| 401  | Unauthorized - Invalid or missing token |
| 403  | Forbidden - Insufficient permissions |
| 404  | Not Found - Resource doesn't exist |
| 413  | Payload Too Large - File size exceeded |
| 500  | Internal Server Error |

## Rate Limiting

Currently no rate limiting is implemented. For production, consider:
- 100 requests per minute per IP
- 1000 requests per hour per authenticated user

## Interactive Documentation

Visit the following URLs for interactive API documentation:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Example Usage (cURL)

### Register and Login
```bash
# Register
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "secure123"
  }'

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=john@example.com&password=secure123"

# Save the token from response
TOKEN="your_jwt_token_here"

# Get current user
curl -X GET http://localhost:8000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

### Book Appointment
```bash
curl -X POST http://localhost:8000/api/appointments \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "doctor_id": 1,
    "appointment_date": "2026-04-15T14:30:00Z",
    "symptoms": "Headache"
  }'
```

### Upload Medical Record
```bash
curl -X POST http://localhost:8000/api/medical-records/upload \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@/path/to/document.pdf" \
  -F "description=Test results"
```

## WebSocket Support

Currently not implemented. Future versions may include real-time notifications for:
- New appointment bookings
- Appointment reminders
- Status updates

## Versioning

Current API version: **v1**

Future versions will be accessible via: `/api/v2/...`
