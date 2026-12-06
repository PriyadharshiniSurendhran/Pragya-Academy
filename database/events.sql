CREATE TABLE academy_events (
 id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 title VARCHAR(200) NOT NULL,
 description TEXT NOT NULL,
 start_date DATE NOT NULL,
 end_date DATE NOT NULL,
 timing VARCHAR(100),
 venue VARCHAR(250) NOT NULL,
 audience VARCHAR(200),
 speaker VARCHAR(150),
 mode VARCHAR(30),
 registration_url VARCHAR(500),
 poster VARCHAR(500),
 participation ENUM('Free','Paid') NOT NULL DEFAULT 'Free',
 status ENUM('Scheduled','Completed','Cancelled') NOT NULL DEFAULT 'Scheduled',
 published TINYINT(1) NOT NULL DEFAULT 0,
 updated_by INT UNSIGNED NOT NULL,
 FOREIGN KEY(updated_by) REFERENCES admin_users(id)
);
