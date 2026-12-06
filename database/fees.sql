CREATE TABLE student_fee_accounts (
 application_id INT UNSIGNED PRIMARY KEY,
 training_fee DECIMAL(12,2) NOT NULL,
 certification_fee DECIMAL(12,2) NOT NULL DEFAULT 0,
 discount DECIMAL(12,2) NOT NULL DEFAULT 0,
 created_by INT UNSIGNED NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(application_id) REFERENCES admission_applications(id),
 FOREIGN KEY(created_by) REFERENCES admin_users(id)
);
CREATE TABLE student_fee_payments (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 application_id INT UNSIGNED NOT NULL,
 amount DECIMAL(12,2) NOT NULL,
 method ENUM('Cash','UPI','Bank transfer','Card') NOT NULL,
 reference_no VARCHAR(150),
 received_by INT UNSIGNED NOT NULL,
 received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(application_id) REFERENCES student_fee_accounts(application_id),
 FOREIGN KEY(received_by) REFERENCES admin_users(id)
);
