# Week 6 – Answers
## 1. DELETE and Idempotency
Yes, DELETE is still idempotent because repeating the same request produces the same final server state. The first request deletes the event and returns 204 No Content, while the second request returns 404 Not Found because the event no longer exists. The important point is that the event remains deleted after both requests.

## 2. CORS
The browser enforces CORS and blocks frontend JavaScript from reading a cross-origin response when the API does not allow the frontend origin. The Vue app runs on port 5173, while the API runs on port 3000, so they have different origins. However, curl can read the response because curl is not a browser and does not enforce CORS.

## 3. Dependency Injection
NestJS creates the EventsService through its IoC container during application startup and module initialization. The container injects the service into EventsController through its constructor, so the controller does not need to use `new EventsService()`. By default, the service uses singleton scope, meaning one instance is shared within the application context.

## 4. DTO Validation
The `forbidNonWhitelisted: true` option in the global ValidationPipe refuses the request because `booked` is not defined in the DTO. It returns a 400 Bad Request error instead of accepting the extra property. Without this option, `whitelist: true` would remove `booked` from the request automatically.

## 5. Business Logic
The "not enough seats" rule belongs in BookingsService because it is business logic that must be enforced by the backend. BookingsController should handle HTTP requests and responses, while Vue form validation is only for user experience and can be bypassed. Keeping this rule in the service ensures that every request follows the same booking rules.
