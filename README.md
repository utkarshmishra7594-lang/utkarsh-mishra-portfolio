# Utkarsh Mishra — Full-Stack Developer Portfolio

A full-stack personal portfolio application built with **React**, **TypeScript**, and **Tailwind CSS** on the frontend, paired with a **Java / Spring Boot** REST API and **PostgreSQL** database on the backend.

- **Live Portfolio:** https://utkarsh-mishra-dev-portfolio-8472.onrender.com
- **Backend API Base URL:** https://utkarsh-mishra-portfolio.onrender.com
- **Repository:** https://github.com/utkarshmishra7594-lang/utkarsh-mishra-portfolio

> **Note:** Both services are hosted on Render. If the backend has been idle, the first request may take a few seconds while the instance wakes up.
>
> ## Portfolio Preview

![Portfolio Homepage](screenshots/portfolio-home.png)

---

## Portfolio Preview

![Portfolio Homepage](screenshots/portfolio-home.png)

---
## Architecture Overview

```text
┌───────────────────────────────────────┐
│   React + TypeScript + Tailwind CSS   │
│         (Vite SPA Frontend)           │
└───────────────────┬───────────────────┘
                    │ HTTPS (JSON)
                    │ POST /api/contact
                    ▼
┌───────────────────────────────────────┐
│       Java 26 + Spring Boot 4.1.2     │
│  Controller -> Service -> Repository  │
│  Bean Validation & Global Exceptions  │
└───────────────────┬───────────────────┘
                    │ JDBC / Spring Data JPA
                    ▼
┌───────────────────────────────────────┐
│              PostgreSQL               │
│            (contacts table)           │
└───────────────────────────────────────┘
```

---

## Tech Stack

### Frontend
- **React 19** & **TypeScript**
- **Vite 8** (build tool & dev server)
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Lucide React** (icons)
- **ESLint** (linting)

### Backend
- **Java 26** & **Spring Boot 4.1.2**
- **Spring WebMVC** (REST controllers & CORS configuration)
- **Spring Data JPA** & **Hibernate**
- **Jakarta Bean Validation** (`spring-boot-starter-validation`)
- **Spring Boot Actuator**
- **Maven** (via included `mvnw` / `mvnw.cmd` wrapper)

### Database, Testing & Deployment
- **PostgreSQL**
- **JUnit 5**, **Mockito**, and **Spring MockMvc**
- **Postman** & **OpenAPI 3.0** specification
- **Docker** (multi-stage build) & **Render**

---

## Key Features

### Frontend (`frontend/`)
- **Responsive Dark-Blue UI:** Clean multi-section layout (`Hero`, `About`, `Skills`, `Projects`, `Education`, `Contact`) with sticky navigation and smooth anchor scrolling.
- **Interactive Contact Form:** Controlled React form with `maxLength` guards, double-submit prevention (`useRef`), loading state, field-level validation error mapping from the backend, accessible `role="status"` feedback, and a direct `mailto:` fallback.
- **Resume & Profile Access:** Direct PDF resume download (`/Resume_Utkarsh_Mishra.pdf`) and external links to GitHub, LinkedIn, LeetCode, and GeeksforGeeks.

### Backend (`portfolio-backend/`)
- **Layered Architecture:** `ContactController` → `ContactService` → `ContactRepository` (`JpaRepository<Contact, Long>`).
- **Input Validation:** Server-side DTO validation (`@NotBlank`, `@Email`, `@Size`) on `ContactRequest`.
- **Centralized Exception Handling:** `@RestControllerAdvice` (`GlobalExceptionHandler`) returning consistent `ApiResponse` JSON payloads for validation errors, malformed JSON (`400`), and unexpected server errors (`500`).
- **CORS Configuration:** Configured in `CorsConfig` for `/api/**` allowing `http://localhost:5173` and `https://utkarsh-mishra-dev-portfolio-8472.onrender.com`.

---

## Project Structure

```text
utkarsh-portfolio/
├── frontend/
│   ├── public/
│   │   └── Resume_Utkarsh_Mishra.pdf
│   ├── src/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── portfolio-backend/
│   ├── src/
│   │   ├── main/java/portfolio_backend/
│   │   │   ├── ApiResponse.java
│   │   │   ├── Contact.java
│   │   │   ├── ContactController.java
│   │   │   ├── ContactRepository.java
│   │   │   ├── ContactRequest.java
│   │   │   ├── ContactService.java
│   │   │   ├── CorsConfig.java
│   │   │   ├── GlobalExceptionHandler.java
│   │   │   ├── HealthController.java
│   │   │   └── PortfolioBackendApplication.java
│   │   ├── main/resources/
│   │   │   └── application.properties
│   │   └── test/java/portfolio_backend/
│   │       ├── ContactApiTest.java
│   │       ├── ContactControllerTest.java
│   │       ├── ContactRequestTest.java
│   │       ├── ContactServiceTest.java
│   │       ├── HealthApiTest.java
│   │       ├── HealthControllerTest.java
│   │       └── PortfolioBackendApplicationTests.java
│   ├── Dockerfile
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
├── postman/
│   ├── collections/Portfolio Backend API Tests/
│   ├── specs/Portfolio Backend API Tests/
│   │   └── Portfolio Backend API Tests.json
│   └── portfolio-api-test-results.json
└── .gitignore
```

---

## API Reference

### 1. Health Check
- **Endpoint:** `GET /api/health`
- **Description:** Verifies that the Spring Boot backend service is running.

**Response (`200 OK`):**
```json
{
  "status": "success",
  "message": "Backend is running successfully!",
  "errors": {}
}
```

### 2. Submit Contact Message
- **Endpoint:** `POST /api/contact`
- **Content-Type:** `application/json`
- **Validation Rules:**
  - `name`: required (`@NotBlank`), max 100 characters
  - `email`: required (`@NotBlank`), valid email format (`@Email`)
  - `subject`: required (`@NotBlank`), max 150 characters
  - `message`: required (`@NotBlank`), max 2000 characters

**Example Request:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Internship Opportunity",
  "message": "Hello Utkarsh, we would like to discuss a backend internship role."
}
```

**Success Response (`200 OK`):**
```json
{
  "status": "success",
  "message": "Your message has been received successfully!",
  "errors": {}
}
```

**Validation Error Response (`400 Bad Request`):**
```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": {
    "email": "Please enter a valid email",
    "message": "Message is required"
  }
}
```

**Malformed JSON Response (`400 Bad Request`):**
```json
{
  "status": "error",
  "message": "Invalid request body. Please check your JSON format.",
  "errors": {}
}
```

**Server Error Response (`500 Internal Server Error`):**
```json
{
  "status": "error",
  "message": "Something went wrong. Please try again later.",
  "errors": {}
}
```

---

## Environment Variables

### Backend (`portfolio-backend`)

| Variable | Purpose | Required | Default |
| :--- | :--- | :---: | :--- |
| `DB_PASSWORD` | PostgreSQL database password | **Yes** | None |
| `DATABASE_URL` | PostgreSQL JDBC connection URL | No | `jdbc:postgresql://localhost:5432/portfolio_db` |
| `DB_USERNAME` | PostgreSQL database username | No | `postgres` |
| `DDL_AUTO` | Hibernate schema DDL mode | No | `update` |
| `SHOW_SQL` | Log Hibernate SQL statements | No | `true` |
| `PORT` | HTTP port for Spring Boot server | No | `8080` |

> **Production Note:** `SHOW_SQL` defaults to `true` for local debugging and can be disabled in production by setting `SHOW_SQL=false`.

### Frontend (`frontend`)

| Variable | Purpose | Required | Default |
| :--- | :--- | :---: | :--- |
| `VITE_API_URL` | Base URL for backend API requests | No (Yes in prod) | `http://localhost:8080` |

---

## Local Setup & Running Locally

### Prerequisites
- **Java 26** (JDK 26)
- **PostgreSQL** (running locally on port `5432` or accessible via JDBC)
- **Node.js** & **npm**

### 1. Database Setup (PostgreSQL)
Create the local database (tables are created automatically by Hibernate when `DDL_AUTO=update`):

```sql
CREATE DATABASE portfolio_db;
```

### 2. Run the Backend (`portfolio-backend`)

**Windows (PowerShell):**
```powershell
cd portfolio-backend
$env:DB_PASSWORD="your_postgres_password"
# Optional overrides:
# $env:DATABASE_URL="jdbc:postgresql://localhost:5432/portfolio_db"
# $env:DB_USERNAME="postgres"
.\mvnw.cmd spring-boot:run
```

**macOS / Linux:**
```bash
cd portfolio-backend
export DB_PASSWORD="your_postgres_password"
# Optional overrides:
# export DATABASE_URL="jdbc:postgresql://localhost:5432/portfolio_db"
# export DB_USERNAME="postgres"
./mvnw spring-boot:run
```

The backend starts on `http://localhost:8080` (`GET http://localhost:8080/api/health`).

### 3. Run the Frontend (`frontend`)

Copy `frontend/.env.example` to `frontend/.env` if you want to customize `VITE_API_URL` (defaults to `http://localhost:8080`).

**Windows (PowerShell):**
```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

**macOS / Linux:**
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The frontend dev server starts on `http://localhost:5173`.

---

## Docker (Backend)

`portfolio-backend/Dockerfile` uses a multi-stage build (`maven:3.9-eclipse-temurin-26` → `eclipse-temurin:26-jre`) and exposes port `8080`.

**Build the image:**
```bash
cd portfolio-backend
docker build -t portfolio-backend .
```

**Run the container (provide PostgreSQL connection details via environment variables):**

*Windows (PowerShell):*
```powershell
docker run --rm -p 8080:8080 `
  -e DATABASE_URL="jdbc:postgresql://host.docker.internal:5432/portfolio_db" `
  -e DB_USERNAME="postgres" `
  -e DB_PASSWORD="your_postgres_password" `
  portfolio-backend
```

*macOS (Docker Desktop):*
```bash
docker run --rm -p 8080:8080 \
  -e DATABASE_URL="jdbc:postgresql://host.docker.internal:5432/portfolio_db" \
  -e DB_USERNAME="postgres" \
  -e DB_PASSWORD="your_postgres_password" \
  portfolio-backend
```

*macOS / Windows (Docker Desktop):*
`host.docker.internal` resolves to your host machine automatically.

*Linux:*
Add `--add-host=host.docker.internal:host-gateway` to the `docker run` command and ensure PostgreSQL is configured to accept connections from the Docker bridge network:
```bash
docker run --rm -p 8080:8080 \
  --add-host=host.docker.internal:host-gateway \
  -e DATABASE_URL="jdbc:postgresql://host.docker.internal:5432/portfolio_db" \
  -e DB_USERNAME="postgres" \
  -e DB_PASSWORD="your_postgres_password" \
  portfolio-backend
```

---

## Testing

### Frontend Checks
```bash
cd frontend
npm run lint
npx tsc --noEmit
npm run build
```

### Backend Test Suite (JUnit 5 / Mockito / MockMvc)
The backend includes 7 test classes under `portfolio-backend/src/test/java/portfolio_backend/`:
- `ContactApiTest` — MockMvc endpoint tests (valid submission, invalid email, blank/whitespace fields, boundary max lengths, missing fields, malformed JSON, unexpected service exception)
- `ContactControllerTest` — Controller unit test
- `ContactRequestTest` — Jakarta Bean Validation unit tests
- `ContactServiceTest` — Service unit test with mocked repository
- `HealthApiTest` & `HealthControllerTest` — Health endpoint tests
- `PortfolioBackendApplicationTests` — Spring context load test (`@SpringBootTest`; requires `DB_PASSWORD` and a reachable PostgreSQL database)

To run the Maven test suite locally (requires `DB_PASSWORD` and PostgreSQL running for `@SpringBootTest`):

*Windows (PowerShell):*
```powershell
cd portfolio-backend
$env:DB_PASSWORD="your_postgres_password"
.\mvnw.cmd test
```

*macOS / Linux:*
```bash
cd portfolio-backend
export DB_PASSWORD="your_postgres_password"
./mvnw test
```

### Postman API Collection
An OpenAPI 3.0 spec and Postman collection covering `GET /api/health` and `POST /api/contact` are stored in `postman/`.
- **Previous Recorded Run:** `postman/portfolio-api-test-results.json` records a prior collection run on **December 13, 2026** with **5 passed** and **0 failed** assertions (historical recorded result, not a live CI run).

---

## Author

**Utkarsh Mishra** — B.Tech CSE Student, Sitare University (Class of 2029)

- **GitHub:** https://github.com/utkarshmishra7594-lang
- **LinkedIn:** https://linkedin.com/in/utkarsh-mishra-b16352367
- **LeetCode:** https://leetcode.com/u/2tAN1z1zAi/
- **GeeksforGeeks:** https://www.geeksforgeeks.org/profile/utkarshmindvx

