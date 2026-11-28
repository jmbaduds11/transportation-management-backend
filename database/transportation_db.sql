CREATE DATABASE IF NOT EXISTS transportation_db;
USE transportation_db;

CREATE TABLE passengers (
  passenger_id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  contact_number VARCHAR(30) NOT NULL
);

CREATE TABLE drivers (
  driver_id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  license_number VARCHAR(50) NOT NULL UNIQUE,
  contact_number VARCHAR(30) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Active'
);

CREATE TABLE vehicles (
  vehicle_id INT AUTO_INCREMENT PRIMARY KEY,
  plate_number VARCHAR(20) NOT NULL UNIQUE,
  vehicle_type VARCHAR(30) NOT NULL,
  capacity INT NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Available'
);

CREATE TABLE routes (
  route_id INT AUTO_INCREMENT PRIMARY KEY,
  origin VARCHAR(100) NOT NULL,
  destination VARCHAR(100) NOT NULL,
  distance DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  fare DECIMAL(10,2) NOT NULL
);

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('Customer', 'Dispatcher', 'Admin') NOT NULL DEFAULT 'Customer',
  passenger_id INT NULL,
  driver_id INT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_user_passenger FOREIGN KEY (passenger_id) REFERENCES passengers(passenger_id) ON DELETE SET NULL,
  CONSTRAINT fk_user_driver FOREIGN KEY (driver_id) REFERENCES drivers(driver_id) ON DELETE SET NULL
);

CREATE TABLE trips (
  trip_id INT AUTO_INCREMENT PRIMARY KEY,
  route_id INT NOT NULL,
  vehicle_id INT NOT NULL,
  driver_id INT NOT NULL,
  departure_time DATETIME NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Scheduled',
  CONSTRAINT fk_trip_route FOREIGN KEY (route_id) REFERENCES routes(route_id) ON DELETE RESTRICT,
  CONSTRAINT fk_trip_vehicle FOREIGN KEY (vehicle_id) REFERENCES vehicles(vehicle_id) ON DELETE RESTRICT,
  CONSTRAINT fk_trip_driver FOREIGN KEY (driver_id) REFERENCES drivers(driver_id) ON DELETE RESTRICT
);

CREATE TABLE bookings (
  booking_id INT AUTO_INCREMENT PRIMARY KEY,
  passenger_id INT NOT NULL,
  trip_id INT NOT NULL,
  seat_number VARCHAR(10) NOT NULL,
  booking_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(30) NOT NULL DEFAULT 'Confirmed',
  CONSTRAINT fk_booking_passenger FOREIGN KEY (passenger_id) REFERENCES passengers(passenger_id) ON DELETE CASCADE,
  CONSTRAINT fk_booking_trip FOREIGN KEY (trip_id) REFERENCES trips(trip_id) ON DELETE CASCADE
);

CREATE TABLE payments (
  payment_id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL UNIQUE,
  amount_paid DECIMAL(10,2) NOT NULL,
  payment_method VARCHAR(30) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Paid',
  payment_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payment_booking FOREIGN KEY (booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE
);

INSERT INTO passengers (first_name, last_name, email, contact_number) VALUES
('Maria', 'Cruz', 'maria@example.com', '09201234567'),
('Juan', 'Santos', 'juan@example.com', '09181234567');

INSERT INTO drivers (first_name, last_name, license_number, contact_number, status) VALUES
('Mark', 'Reyes', 'N03-45-678901', '09191234567', 'Active'),
('Carlos', 'Mendoza', 'N03-45-678902', '09197654321', 'Active');

INSERT INTO vehicles (plate_number, vehicle_type, capacity, status) VALUES
('ABC-1234', 'Bus', 40, 'Available'),
('XYZ-5678', 'Van', 15, 'Available');

INSERT INTO routes (origin, destination, distance, fare) VALUES
('Calamba', 'Manila', 54.50, 150.00),
('Calamba', 'Tagaytay', 35.00, 120.00);

-- Password for all seeded accounts below is: Password123!
INSERT INTO users (email, password_hash, role, passenger_id) VALUES
('admin@tms.com', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'Admin', NULL),
('dispatcher@tms.com', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'Dispatcher', NULL),
('maria@example.com', '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW', 'Customer', 1);

INSERT INTO trips (route_id, vehicle_id, driver_id, departure_time, status) VALUES
(1, 1, 1, '2026-11-28 08:00:00', 'Scheduled'),
(2, 2, 2, '2026-11-28 10:00:00', 'Scheduled');

INSERT INTO bookings (passenger_id, trip_id, seat_number, status) VALUES
(1, 1, 'A1', 'Confirmed');

INSERT INTO payments (booking_id, amount_paid, payment_method, status) VALUES
(1, 150.00, 'Online', 'Paid');
