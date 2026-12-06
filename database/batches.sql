CREATE TABLE academy_batches (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 course_id INT UNSIGNED NOT NULL,
 name VARCHAR(150) NOT NULL,
 faculty_id INT UNSIGNED NOT NULL,
 start_date DATE NOT NULL,
 end_date DATE NOT NULL,
 schedule VARCHAR(250) NOT NULL,
 mode ENUM('Online','Offline') NOT NULL,
 capacity INT UNSIGNED NOT NULL,
 status ENUM('Upcoming','Ongoing','Completed','Cancelled') NOT NULL DEFAULT 'Upcoming',
 created_by INT UNSIGNED NOT NULL,
 FOREIGN KEY(course_id) REFERENCES academy_courses(id),
 FOREIGN KEY(faculty_id) REFERENCES admin_users(id),
 FOREIGN KEY(created_by) REFERENCES admin_users(id)
);
CREATE TABLE batch_enrolments (
 batch_id INT UNSIGNED NOT NULL,
 application_id INT UNSIGNED NOT NULL,
 enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(batch_id,application_id),
 FOREIGN KEY(batch_id) REFERENCES academy_batches(id),
 FOREIGN KEY(application_id) REFERENCES admission_applications(id)
);
