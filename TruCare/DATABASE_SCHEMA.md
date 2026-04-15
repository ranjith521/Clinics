# TruCare Clinics - Database Schema

## Overview

The database uses PostgreSQL and consists of 4 main tables with relationships to manage clinic operations.

## Entity Relationship Diagram

```
┌─────────────────┐         ┌──────────────────┐
│     USERS       │         │     DOCTORS      │
├─────────────────┤         ├──────────────────┤
│ id (PK)         │         │ id (PK)          │
│ name            │         │ name             │
│ email (UNIQUE)  │         │ specialization   │
│ password_hash   │         │ experience       │
│ role            │         │ qualification    │
│ phone           │         │ email            │
│ address         │         │ phone            │
│ date_of_birth   │         │ availability     │
│ created_at      │         │ consultation_fee │
│ updated_at      │         │ image_url        │
└────────┬────────┘         └────────┬─────────┘
         │                           │
         │        ┌──────────────────┴──────────────────┐
         │        │                                     │
         └────────┴────────────┐           ┌───────────┴─────────┐
                  │            │           │                     │
         ┌────────▼────────────▼───────────┴─┐   ┌──────────────▼───────┐
         │      APPOINTMENTS                 │   │  MEDICAL_RECORDS     │
         ├───────────────────────────────────┤   ├──────────────────────┤
         │ id (PK)                           │   │ id (PK)              │
         │ user_id (FK → users.id)           │   │ user_id (FK→users.id)│
         │ doctor_id (FK → doctors.id)       │   │ file_name            │
         │ appointment_date                  │   │ file_path            │
         │ status (ENUM)                     │   │ file_type            │
         │ symptoms                          │   │ file_size            │
         │ notes                             │   │ description          │
         │ created_at                        │   │ uploaded_at          │
         │ updated_at                        │   └──────────────────────┘
         └───────────────────────────────────┘
```

## Tables

### 1. users

Stores patient and admin user information.

| Column         | Type      | Constraints                | Description                    |
|---------------|-----------|----------------------------|--------------------------------|
| id            | INTEGER   | PRIMARY KEY, AUTO INCREMENT| Unique user identifier         |
| name          | VARCHAR(100) | NOT NULL                | Full name                      |
| email         | VARCHAR(255) | UNIQUE, NOT NULL        | Email address (login)          |
| password_hash | VARCHAR(255) | NOT NULL                | Hashed password (bcrypt)       |
| role          | ENUM      | NOT NULL, DEFAULT 'patient'| 'admin' or 'patient'        |
| phone         | VARCHAR(20)  | NULL                     | Contact number                 |
| address       | TEXT      | NULL                       | Physical address               |
| date_of_birth | DATETIME  | NULL                       | Date of birth                  |
| created_at    | TIMESTAMP | DEFAULT NOW()              | Account creation timestamp     |
| updated_at    | TIMESTAMP | ON UPDATE NOW()            | Last update timestamp          |

**Indexes:**
- PRIMARY KEY on `id`
- UNIQUE INDEX on `email`

### 2. doctors

Stores doctor information and availability.

| Column           | Type         | Constraints                | Description                    |
|-----------------|--------------|----------------------------|--------------------------------|
| id              | INTEGER      | PRIMARY KEY, AUTO INCREMENT| Unique doctor identifier       |
| name            | VARCHAR(100) | NOT NULL                   | Full name                      |
| specialization  | VARCHAR(100) | NOT NULL                   | Medical specialty              |
| experience      | INTEGER      | NOT NULL                   | Years of experience            |
| qualification   | VARCHAR(255) | NULL                       | Educational qualification      |
| email           | VARCHAR(255) | UNIQUE, NULL               | Contact email                  |
| phone           | VARCHAR(20)  | NULL                       | Contact number                 |
| availability    | TEXT         | NULL                       | Schedule (JSON string)         |
| consultation_fee| INTEGER      | DEFAULT 500                | Fee in rupees                  |
| image_url       | VARCHAR(500) | NULL                       | Profile image URL              |
| created_at      | TIMESTAMP    | DEFAULT NOW()              | Record creation timestamp      |
| updated_at      | TIMESTAMP    | ON UPDATE NOW()            | Last update timestamp          |

**Indexes:**
- PRIMARY KEY on `id`
- UNIQUE INDEX on `email`

### 3. appointments

Stores appointment bookings between patients and doctors.

| Column            | Type      | Constraints                | Description                    |
|------------------|-----------|----------------------------|--------------------------------|
| id               | INTEGER   | PRIMARY KEY, AUTO INCREMENT| Unique appointment identifier  |
| user_id          | INTEGER   | FOREIGN KEY, NOT NULL      | References users(id)           |
| doctor_id        | INTEGER   | FOREIGN KEY, NOT NULL      | References doctors(id)         |
| appointment_date | DATETIME  | NOT NULL                   | Scheduled date and time        |
| status           | ENUM      | NOT NULL, DEFAULT 'booked' | 'booked', 'completed', 'cancelled' |
| symptoms         | TEXT      | NULL                       | Patient symptoms description   |
| notes            | TEXT      | NULL                       | Doctor's notes                 |
| created_at       | TIMESTAMP | DEFAULT NOW()              | Booking creation timestamp     |
| updated_at       | TIMESTAMP | ON UPDATE NOW()            | Last update timestamp          |

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `user_id` → `users(id)` (CASCADE DELETE)
- FOREIGN KEY on `doctor_id` → `doctors(id)` (CASCADE DELETE)
- INDEX on `appointment_date`
- INDEX on `status`

### 4. medical_records

Stores patient medical records and documents.

| Column       | Type         | Constraints                | Description                    |
|-------------|--------------|----------------------------|--------------------------------|
| id          | INTEGER      | PRIMARY KEY, AUTO INCREMENT| Unique record identifier       |
| user_id     | INTEGER      | FOREIGN KEY, NOT NULL      | References users(id)           |
| file_name   | VARCHAR(255) | NOT NULL                   | Original filename              |
| file_path   | VARCHAR(500) | NOT NULL                   | Server file path               |
| file_type   | VARCHAR(50)  | NULL                       | MIME type                      |
| file_size   | INTEGER      | NULL                       | Size in bytes                  |
| description | TEXT         | NULL                       | Record description             |
| uploaded_at | TIMESTAMP    | DEFAULT NOW()              | Upload timestamp               |

**Indexes:**
- PRIMARY KEY on `id`
- FOREIGN KEY on `user_id` → `users(id)` (CASCADE DELETE)

## Enumerations

### UserRole
- `admin`: Administrator with full access
- `patient`: Regular patient user

### AppointmentStatus
- `booked`: Appointment is scheduled
- `completed`: Appointment finished
- `cancelled`: Appointment cancelled

## Relationships

1. **Users ← Appointments** (One-to-Many)
   - One user can have multiple appointments
   - Deleting a user deletes all their appointments

2. **Doctors ← Appointments** (One-to-Many)
   - One doctor can have multiple appointments
   - Deleting a doctor deletes all their appointments

3. **Users ← Medical Records** (One-to-Many)
   - One user can have multiple medical records
   - Deleting a user deletes all their medical records

## Sample Data

### Insert Admin User
```sql
INSERT INTO users (name, email, password_hash, role) 
VALUES (
    'Admin User',
    'admin@trucare.com',
    '$2b$12$hashed_password_here',
    'admin'
);
```

### Insert Sample Doctor
```sql
INSERT INTO doctors (name, specialization, experience, qualification, phone, consultation_fee)
VALUES (
    'Dr. Rajesh Kumar',
    'Cardiologist',
    15,
    'MBBS, MD (Cardiology)',
    '+91 9876543210',
    800
);
```

### Insert Sample Appointment
```sql
INSERT INTO appointments (user_id, doctor_id, appointment_date, symptoms, status)
VALUES (
    1,
    1,
    '2026-04-15 14:30:00',
    'Chest pain and irregular heartbeat',
    'booked'
);
```

## Database Migrations

Using Alembic for version control:

```bash
# Create a new migration
alembic revision --autogenerate -m "Description"

# Apply migrations
alembic upgrade head

# Rollback
alembic downgrade -1
```

## Backup & Restore

```bash
# Backup
pg_dump -U trucare trucare_clinics > backup.sql

# Restore
psql -U trucare trucare_clinics < backup.sql
```

## Performance Optimization

1. **Indexes**: Already created on foreign keys and frequently queried columns
2. **Connection Pooling**: Configured in SQLAlchemy
3. **Query Optimization**: Use joins instead of multiple queries
4. **Pagination**: Implement LIMIT/OFFSET for large datasets

## Security Considerations

1. **Passwords**: Always hashed using bcrypt (never stored in plain text)
2. **SQL Injection**: Protected by SQLAlchemy ORM parameterized queries
3. **Access Control**: Enforced at application level via JWT and role-based permissions
4. **File Upload**: Validated size and type, stored outside web root
