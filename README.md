# Full-Stack Portfolio Website

A modern, responsive personal portfolio built with a React frontend and Node.js/Express backend using MongoDB.

## Tech Stack

- Frontend: React (Vite), CSS3, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB (Atlas/local)

## Folder Structure

```text
full_stack_portfolio/
  portfolio-client/   # React frontend
  portfolio-server/   # Express + MongoDB backend
```

## Features

- Responsive hero, about, skills, projects, and contact sections
- Smooth scroll reveal animations and hover effects
- Dark/light mode toggle (saved in local storage)
- Dynamic projects fetched from backend API
- Contact form with frontend and backend validation
- Backend REST APIs:
  - `GET /api/projects`
  - `POST /api/projects`
  - `PUT /api/projects/:id`
  - `DELETE /api/projects/:id`
  - `POST /api/contact`
- Error handling and loading states

## Local Setup

### 1) Backend setup

```bash
cd portfolio-server
cp .env.example .env
```

Fill `.env`:

- `MONGO_URI`: your MongoDB connection string
- `PORT`: backend port (default 5000)
- `CLIENT_URL`: frontend URL (default `http://localhost:5173`)
- `CONTACT_RECEIVER_EMAIL`: where contact form emails are delivered (default `rithikm084@gmail.com`)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: SMTP credentials used to send contact emails

Install and run:

```bash
npm install
npm run dev
```

### 2) Frontend setup

```bash
cd portfolio-client
cp .env.example .env
npm install
npm run dev
```

`VITE_API_BASE_URL` should point to your backend API (default `http://localhost:5000/api`).

## Deployment Guide

- Frontend (Vercel/Netlify):
  - Build command: `npm run build`
  - Output directory: `dist`
  - Set env `VITE_API_BASE_URL` to deployed backend URL

- Backend (Render/Railway/Heroku):
  - Start command: `npm start`
  - Set `MONGO_URI`, `PORT`, and `CLIENT_URL`

- Database:
  - Use MongoDB Atlas and allow your backend host/IP

## Customization Notes

- Replace placeholder name and intro in `portfolio-client/src/App.jsx`
- Add your profile image or update avatar block
- Add your resume file in `portfolio-client/public` and update resume link if needed
- Add projects using API tools (Postman/Thunder Client/admin panel later)

## API Sample Payloads

### Create project

```json
{
  "title": "Task Manager",
  "description": "A productivity app with Kanban board features.",
  "techStack": ["React", "Node.js", "MongoDB"],
  "githubLink": "https://github.com/yourname/task-manager",
  "liveDemoLink": "https://task-manager-demo.vercel.app",
  "featured": true
}
```

### Submit contact message

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "message": "I would like to discuss a frontend role."
}
```
