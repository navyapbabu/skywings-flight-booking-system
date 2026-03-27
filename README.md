# ✈️ SkyWings – Flight Booking System

A full-stack flight booking application built with **Spring Boot** (backend) and **React + Vite** (frontend).

---

## 🛠️ Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Backend   | Java 17, Spring Boot, Spring Data JPA |
| Database  | PostgreSQL                        |
| Frontend  | React, Vite, TailwindCSS, Axios   |

---

## ⚙️ Getting Started

### Prerequisites
- Java 17+
- Maven
- Node.js 18+
- PostgreSQL (running locally on port 5432)

---

### 1. Database Setup

Create a PostgreSQL database:
```sql
CREATE DATABASE "FlightBookingDB";
```

---

### 2. Backend Setup

```bash
cd backend
```

Copy the local properties template and fill in your credentials:
```bash
cp src/main/resources/application-local.properties.example \
   src/main/resources/application-local.properties
```

Edit `application-local.properties` with your PostgreSQL username and password:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/FlightBookingDB
spring.datasource.username=YOUR_DB_USERNAME
spring.datasource.password=YOUR_DB_PASSWORD
```

Run the backend:
```bash
.\mvnw.cmd spring-boot:run        # Windows
./mvnw spring-boot:run            # Mac/Linux
```

The backend starts on **http://localhost:8080**

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend starts on **http://localhost:5173**

---

## 🔐 Security Notes

- **Never commit** `application-local.properties` — it is gitignored.
- All credentials are loaded from `application-local.properties` or OS environment variables:
  - `DB_URL`
  - `DB_USERNAME`
  - `DB_PASSWORD`

---

## 📁 Project Structure

```
FlightBookingSystem/
├── backend/                  # Spring Boot API
│   └── src/main/
│       ├── java/com/flightBooking/
│       │   ├── Controller/
│       │   ├── Service/
│       │   ├── entity/
│       │   └── repository/
│       └── resources/
│           ├── application.properties          ✅ safe to commit
│           ├── application-local.properties    🔒 gitignored (your secrets)
│           └── application-local.properties.example  ✅ template to share
└── frontend/                 # React + Vite app
    └── src/
        └── pages/
            ├── Home.jsx
            ├── Flights.jsx
            ├── Booking.jsx
            └── MyBookings.jsx
```
