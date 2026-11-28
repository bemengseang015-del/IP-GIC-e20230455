# Week 5 Practice: Building a Single Page Application (SPA)
**Project:** Campus Events SPA – Week 5 Practice  
**StudentName:** Be Mengseang  
**StudentId:** e20230455  
**Course:** Internet Programming

## 1. Overview
This project is a Campus Events Single Page Application (SPA) built with Vue 3. It extends the previous week's application by adding multiple pages, client-side routing, shared state management, form validation, and API integration.

The backend uses JSON Server as a mock REST API. In Week 6, this mock API will be replaced with NestJS.

## 2. Technologies Used
- **Vue 3** – Frontend framework
- **TypeScript** – Type-safe JavaScript
- **Vue Router** – Client-side routing and navigation
- **Pinia** – Shared state management
- **JSON Server** – Mock REST API
- **Vite** – Development server and build tool
- **Vitest** – Unit testing
- **Vue Test Utils** – Component testing

**Requirements:**
- Node.js 24 LTS
- npm 11

## 3. Project Features
- Display campus events from the API.
- Navigate between pages without reloading the browser.
- View event details using route parameters.
- Protect organiser-only pages using navigation guards.
- Manage event data using Pinia.
- Display loading, error, and success states.
- Validate booking forms before submission.
- Book seats and update the remaining event capacity.
- Manage bookings using a shared store.
- Search events by title or location.
- Filter events by category.
- Create new events as an organiser.

## 4. Implementation Tasks
### Part A – Vue Router
File: `src/router/index.ts`

Implemented:
- Application routes using Vue Router.
- Lazy loading for page components.
- Dynamic event detail route using `:id`.
- Route parameters passed as component props.
- Catch-all route for pages that do not exist.
- Navigation guard for organiser-only pages.

Unauthorised users are redirected to the events page with a `denied=1` query parameter.

### Part B – Events Store
File: `src/stores/events.ts`

Implemented a Pinia store to manage event data.

Features:
- Fetch all events from the API.
- Find an event by ID.
- Create and update events.
- Track loading, error, and success states.

### Part C – Booking Validation and Form
Files:
- `src/validation.ts`
- `src/components/BookingForm.vue`

Implemented:
- Name validation.
- Email validation.
- Seat quantity validation.
- Maximum booking limit validation.
- Reactive form state.
- Computed validation errors.
- Submission handling.
- Pending state while booking.

The form trims the name and email before submitting valid booking data.

### Part D – Bookings Store
File: `src/stores/bookings.ts`

Implemented a Pinia action to book seats.

The booking process:
1. Check whether enough seats are available.
2. Create a booking through the API.
3. Update the event's booked seat count through the API.
4. Update the events store.
5. Add the new booking to the bookings store.

The store also supports cancelling bookings.

### Part E – Event Filters Composable
File: `src/composables/useEventFilters.ts`

Implemented a reusable composable for filtering events.

Features:
- Search events by title.
- Search events by location.
- Filter events by category.
- Use reactive state and computed properties to update visible events automatically.

## 5. Project Structure
```text
campus-events-week05/
├── src/
│   ├── api/
│   ├── components/
│   │   ├── BookingForm.vue
│   │   └── EventForm.vue
│   ├── composables/
│   │   └── useEventFilters.ts
│   ├── pages/
│   ├── router/
│   │   └── index.ts
│   ├── stores/
│   │   ├── events.ts
│   │   ├── bookings.ts
│   │   └── session.ts
│   ├── validation.ts
│   ├── types.ts
│   └── main.ts
├── tests/
├── db.json
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 6. Installation and Running the Project
### Step 1 – Install dependencies
```bash
npm install
```

### Step 2 – Start the mock API
Open the first terminal:

```bash
npm run api
```

JSON Server runs at:

```text
http://localhost:3000
```

### Step 3 – Start the frontend
Open a second terminal:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

### Step 4 – Run tests
```bash
npm test
```

### Step 5 – Type-check the project
```bash
npm run check
```

### Step 6 – Build the project
```bash
npm run build
```

## 7. API Endpoints
The mock API uses `db.json` as its database.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/events` | Get all events |
| GET | `/events/:id` | Get one event |
| POST | `/events` | Create an event |
| PATCH | `/events/:id` | Update event information |
| GET | `/bookings` | Get all bookings |
| POST | `/bookings` | Create a booking |
| PATCH | `/bookings/:id` | Update a booking |

## 8. Testing Results
All automated tests passed successfully.

| Test file | Tests | Result |
|---|---:|---|
| Validation | 9 | Passed |
| Format | 2 | Passed |
| Stores | 7 | Passed |
| BookingForm | 4 | Passed |
| Router | 3 | Passed |
| EventsPage | 4 | Passed |
| **Total** | **29** | **29 passed** |

Additional verification:

- `npm run check` – No TypeScript errors.
- `npm run build` – Build completed successfully.

## 9. Important Notes
- The API is a mock backend powered by JSON Server.
- Booking operations update `db.json`.
- The API does not need to run when executing the automated tests because the tests mock `fetch`.
- To reset the tracked database file to its Git version, use:

```bash
git checkout -- db.json
```

This discards local changes to `db.json`.

## 10. Learning Outcomes
After completing this practice, I learned how to:

- Build a multi-page SPA using Vue Router.
- Use dynamic routes and navigation guards.
- Manage shared application state with Pinia.
- Handle asynchronous API requests.
- Validate forms using reactive and computed properties.
- Coordinate updates between multiple stores.
- Create reusable composables.
- Test Vue components, stores, and routing with Vitest.
- Type-check and build a Vue TypeScript application.

## 11. Future Improvement
In Week 6, the JSON Server mock API will be replaced with a NestJS backend to provide a more complete backend architecture.