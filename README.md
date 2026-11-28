# Transportation Management System - Backend API

**Course:** ITEC 116 - IT Elective 4 (Systems Integration and Architecture 2)  
**Author:** Jan Mhikel P. Baduya (BSIT-4A)  

## Project Overview
A RESTful backend prototype for a Transportation Management System built with NestJS, TypeORM, MySQL, and JWT Authentication. It implements full CRUD operations for Vehicles, Routes, Drivers, Trips, Bookings, Passengers, and Payments, secured with Role-Based Access Control (`Customer`, `Dispatcher`, `Admin`).

## Technology Stack
- **Backend Framework:** NestJS (TypeScript)
- **ORM:** TypeORM
- **Database:** MySQL
- **Authentication & Security:** JWT (`passport-jwt`), `bcrypt`, `class-validator`
- **API Testing:** Postman

## Local Setup & Installation
1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure MySQL Database:**
   - Start MySQL (e.g., via XAMPP or MySQL Workbench).
   - Import `database/transportation_db.sql` into phpMyAdmin or MySQL CLI to create `transportation_db` and seed sample records.
3. **Configure Environment Variables:**
   - Duplicate `.env.example` as `.env` and update your MySQL credentials.
4. **Run the Server:**
   ```bash
   npm run start:dev
   ```
   The API will run at `http://localhost:3000/api/v1`.
