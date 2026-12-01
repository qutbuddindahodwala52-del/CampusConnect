# CampusConnect – Smart Campus Management System

CampusConnect is a full-stack campus management application built using the MERN stack. It provides a centralized platform for students to access campus services, manage activities, and stay updated with college announcements.

## Features

- Student Registration and Login
- Secure JWT Authentication
- Campus Dashboard
- College Events and Announcements
- Classroom and Lab Booking
- Student Complaints Management
- Lost and Found Management
- Image Upload Support
- Protected Routes
- Responsive User Interface

## Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Bootstrap
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Multer

## Project Structure

```text
CampusConnect/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/qutbuddindahodwala52-del/CampusConnect.git
cd CampusConnect
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder and configure the environment variables required by the application.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend will run at:

`http://localhost:5173`

## Security

- Environment variables are stored in a local `.env` file.
- Passwords are hashed using bcryptjs.
- Authentication is handled using JWT.
- Uploaded user images are stored separately from source code.

Never upload actual environment variables, passwords, or secret credentials to GitHub.

## Author

**Qutbuddin**

---

*CampusConnect – Smart Campus Management System*
