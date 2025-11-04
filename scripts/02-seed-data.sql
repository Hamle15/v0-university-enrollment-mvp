-- Seed data for University Enrollment System
-- This script populates the database with sample data for testing

-- Insert demo users
INSERT INTO users (id, email, name, role, password_hash) VALUES
(1, 'student@example.com', 'John Doe', 'applicant', 'demo_hash'),
(2, 'admissions@university.edu', 'Sarah Johnson', 'admissions', 'demo_hash'),
(3, 'coordinator@university.edu', 'Dr. Michael Smith', 'coordinator', 'demo_hash'),
(4, 'jane.smith@email.com', 'Jane Smith', 'applicant', 'demo_hash'),
(5, 'alex.chen@email.com', 'Alex Chen', 'applicant', 'demo_hash'),
(6, 'maria.garcia@email.com', 'Maria Garcia', 'applicant', 'demo_hash')
ON CONFLICT (email) DO NOTHING;

-- Insert sample applications
INSERT INTO applications (id, applicant_id, applicant_name, email, phone, date_of_birth, nationality, status, submission_date, interview_date, interview_time) VALUES
(1, 1, 'John Doe', 'student@example.com', '+1-555-0123', '2000-05-15', 'United States', 'pending-review', '2024-01-15 10:30:00', NULL, NULL),
(2, 4, 'Jane Smith', 'jane.smith@email.com', '+1-555-0124', '1999-08-22', 'Canada', 'approved-by-admissions', '2024-01-10 14:20:00', NULL, NULL),
(3, 5, 'Alex Chen', 'alex.chen@email.com', '+1-555-0125', '2001-03-10', 'Singapore', 'interview-scheduled', '2024-01-08 09:15:00', '2024-02-15', '14:00:00'),
(4, 6, 'Maria Garcia', 'maria.garcia@email.com', '+1-555-0126', '2000-11-30', 'Mexico', 'needs-correction', '2024-01-12 16:45:00', NULL, NULL)
ON CONFLICT (id) DO NOTHING;

-- Insert sample documents
INSERT INTO documents (id, application_id, name, type, status, rejection_reason) VALUES
(1, 1, 'Passport Copy', 'identification', 'pending', NULL),
(2, 1, 'High School Transcript', 'academic', 'pending', NULL),
(3, 2, 'Driver License', 'identification', 'approved', NULL),
(4, 2, 'University Transcript', 'academic', 'approved', NULL),
(5, 3, 'National ID', 'identification', 'approved', NULL),
(6, 3, 'Diploma Certificate', 'academic', 'approved', NULL),
(7, 4, 'Birth Certificate', 'identification', 'rejected', 'Document is not clear, please upload a higher quality scan'),
(8, 4, 'Academic Records', 'academic', 'pending', NULL)
ON CONFLICT (id) DO NOTHING;

-- Insert application status history
INSERT INTO application_status_history (application_id, old_status, new_status, changed_by, reason) VALUES
(2, 'pending-review', 'approved-by-admissions', 2, 'All documents verified and academic requirements met'),
(3, 'approved-by-admissions', 'interview-scheduled', 3, 'Interview scheduled for final evaluation'),
(4, 'pending-review', 'needs-correction', 2, 'Birth certificate needs to be re-uploaded with better quality');

-- Reset sequences to continue from the last inserted ID
SELECT setval('users_id_seq', (SELECT MAX(id) FROM users));
SELECT setval('applications_id_seq', (SELECT MAX(id) FROM applications));
SELECT setval('documents_id_seq', (SELECT MAX(id) FROM documents));
SELECT setval('application_status_history_id_seq', (SELECT MAX(id) FROM application_status_history));
