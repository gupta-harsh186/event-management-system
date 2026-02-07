# Event Management System 🎉

A backend application where admins manage events and users register for approved events.

## Features
- JWT Authentication
- Admin & User roles
- Admin can create, approve, delete events
- Users can view approved events
- Users can register for events
- Capacity & duplicate registration handling

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Events (Admin)
- POST /api/events
- PUT /api/events/approve/:id
- DELETE /api/events/:id

### Events (User)
- GET /api/events

### Registration
- POST /api/registrations/:eventId
- DELETE /api/registrations/:eventId

## Run Locally
1. npm install
2. Create .env file
3. npm run dev
