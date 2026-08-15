# TaskFlow - AI-Powered Task Manager

A full-stack task management application with AI-powered subtask generation using Google Gemini API.

## Tech Stack
- Backend: Java 21, Spring Boot 4.0.2, REST APIs, Maven
- Frontend: React.js, JavaScript, HTML/CSS
- AI: Google Gemini 3.6 Flash API
- Infrastructure: Apache Tomcat, Google Cloud Platform

## Features
- Create, read, update, and delete tasks
- Priority levels (High, Medium, Low) with color-coded badges
- Mark tasks as complete
- AI-powered subtask generation using Gemini
- AI-powered task prioritization
- Responsive clean UI

## API Endpoints
- POST /api/tasks - Create a task
- GET /api/tasks - Get all tasks
- GET /api/tasks/{id} - Get one task
- PUT /api/tasks/{id} - Update a task
- DELETE /api/tasks/{id} - Delete a task
- POST /api/ai/suggest - AI subtask generation
- POST /api/ai/prioritize - AI task prioritization

## Setup
Backend: Navigate to backend/, add your Gemini API key to src/main/resources/application.properties, then run ./mvnw spring-boot:run

Frontend: Navigate to frontend/, run npm install, then npm start

## Architecture
React Frontend (port 3000) -> Spring Boot Backend (port 8080) -> Gemini API

## Author
Suryaprakash Veeramani - Michigan State University, BS/MS Computer Science
