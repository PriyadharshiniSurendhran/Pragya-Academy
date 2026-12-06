CREATE TABLE student_attendance (
 batch_id INT UNSIGNED NOT NULL,
 application_id INT UNSIGNED NOT NULL,
 attendance_date DATE NOT NULL,
 status ENUM('Present','Absent','Late','Excused') NOT NULL,
 marked_by INT UNSIGNED NOT NULL,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 PRIMARY KEY(batch_id,application_id,attendance_date),
 FOREIGN KEY(batch_id,application_id) REFERENCES batch_enrolments(batch_id,application_id),
 FOREIGN KEY(marked_by) REFERENCES admin_users(id)
);
CREATE TABLE employee_attendance (
 user_id INT UNSIGNED NOT NULL,
 attendance_date DATE NOT NULL,
 status ENUM('Present','Absent','Late','Leave','Holiday') NOT NULL,
 marked_by INT UNSIGNED NOT NULL,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 PRIMARY KEY(user_id,attendance_date),
 FOREIGN KEY(user_id) REFERENCES admin_users(id),
 FOREIGN KEY(marked_by) REFERENCES admin_users(id)
);
