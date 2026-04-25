REST API with File System using Express
Overview
This project is designed to teach how to build a REST API using Express with a clean layered architecture, using the file system (JSON files) instead of a database.

Objectives
Understand REST API principles
Learn layered architecture (Controller → Service → Repository)
Handle data persistence using files
Implement validation and error handling

Tech Stack
Node.js
Express

Project Structure
project-root/
│
├── src/
│   ├── controllers/
│   │   └── user.controller.js
│   │
│   ├── services/
│   │   └── user.service.js
│   │
│   ├── repositories/
│   │   └── user.repository.js
│   │
│   ├── routes/
│   │   └── user.routes.js
│   │
│   ├── utils/
│   │   └── file.utils.js
│   │
│   ├── middleware/
│   │   └── error.middleware.js
│   │
│   ├── validators/ (optional)
│   │   └── user.validator.js
│   │
│   ├── data/
│   │   └── users.json
│   │
│   └── app.js
│
├── package.json
└── README.md

Architecture
Client (Postman)
   ↓
Routes
   ↓
Controller
   ↓
Service Layer
   ↓
Repository Layer
   ↓
File System

Layer Responsibilities
1. Routes Layer
Define API endpoints
Connect routes to controllers
2. Controller Layer
Extract request data (body, params, query)
Call service layer
Return HTTP response (status + JSON)
3. Service Layer
Handle business logic
Validate data (or call validator)
Check conditions (e.g. user exists)
Call repository layer
4. Repository Layer
Read/write data from JSON files
No business logic
5. Utils (File Handling)
Generic functions for:
Reading files
Writing files

Features to Implement
Implement CRUD operations for a resource (Users):
Create User (POST /users)
Get All Users (GET /users)
Get User by ID (GET /users/:id)
Update User (PUT /users/:id)
Delete User (DELETE /users/:id)

Data Storage Rules
Store data in JSON files
Handle:
Missing file
Empty file
Invalid JSON

Validation
Validate request data
Example checks:
Required fields
Email format
Unique email

Error Handling
Create centralized error middleware
Use consistent error structure:
{
  "success": false,
  "error": "Error message"
}

Response Format
{
  "success": true,
  "data": {},
  "error": null
}

HTTP Status Codes
200 OK
201 Created
400 Bad Request
404 Not Found
500 Internal Server Error

