# Week 6 Practice: A REST API with NestJS
## Campus Events API
This project is a REST API built with **NestJS** for managing campus events and event bookings.

For Week 6, application data is stored in memory, so all data resets when the server restarts. In Week 7, the application will be connected to PostgreSQL.

## 1. Requirements
- Node.js 24 LTS
- npm 11

## 2. Installation and Setup
Clone or open the project, then install its dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run start:dev
```

The API runs at:

```text
http://localhost:3000
```

The development server automatically restarts when source files change.

## 3. Implementation Tasks
### A. DTO Validation
**File:** `src/events/dto/create-event.dto.ts`

Implemented request validation using `class-validator` and DTOs.

Validation ensures that:
- Required fields are provided.
- Input values have the correct data types.
- Invalid values are rejected.
- Clients cannot submit restricted fields such as `id` and `booked`.

Invalid requests return HTTP `400 Bad Request`.

### B. Events CRUD Operations
**Files:**
- `src/events/events.service.ts`
- `src/events/events.controller.ts`

Implemented the main event management operations:

- **Create:** Add a new campus event.
- **Read:** Retrieve all events or find an event by ID.
- **Update:** Modify an existing event using PATCH.
- **Delete:** Remove an event.

The API also handles invalid IDs and events that cannot be found.

### C. Event Booking Rules
**Folder:** `src/bookings/`

Implemented booking functionality and business rules.

Features include:
- Create a booking for an event.
- Check the number of available seats.
- Reject bookings when there are insufficient seats.
- Update the event's available booking capacity.
- Cancel a booking and return the seats to the event.

When there are not enough seats, the API returns:

```text
409 Conflict
```

Booking business logic is handled in `BookingsService`.

## 4. API Specification
Read the API contract before testing:

```text
docs/api-contract.md
```

This document describes the API endpoints, request bodies, response status codes, and validation rules.

## 5. Running Tests
### Unit Tests

Run:

```bash
npm test
```

Unit tests verify the service logic.

Expected result: **8 tests passed**.

### End-to-End Tests
Run:

```bash
npm run test:e2e
```

E2E tests verify the API through HTTP requests, including:
- Event endpoints.
- Booking endpoints.
- Request validation.
- HTTP status codes.
- CORS configuration.

Expected result: **13 tests passed**.

### Build
Run:

```bash
npm run build
```

The project should compile successfully without errors.

### Lint

Run:

```bash
npm run lint
```

This checks the source code for common errors and code-quality issues.

## 6. HTTP Requests

The file `requests.http` contains ready-made HTTP requests for testing the API.

You can use the **REST Client** extension in Visual Studio Code to execute these requests.

## 7. Project Structure

```text
campus-events-api-week06/
├── docs/
│   └── api-contract.md
├── src/
│   ├── bookings/
│   │   ├── booking.entity.ts
│   │   ├── bookings.controller.ts
│   │   ├── bookings.module.ts
│   │   ├── bookings.service.ts
│   │   ├── bookings.service.spec.ts
│   │   └── dto/
│   ├── events/
│   │   ├── event.entity.ts
│   │   ├── events.controller.ts
│   │   ├── events.module.ts
│   │   ├── events.service.ts
│   │   ├── events.service.spec.ts
│   │   └── dto/
│   ├── app.module.ts
│   ├── main.ts
│   └── setup.ts
├── test/
│   └── api.e2e-spec.ts
├── week06/
│   └── ANSWERS.md
├── requests.http
├── package.json
├── tsconfig.json
└── README.md
```
