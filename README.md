# 🎟️ EventEase – MERN Stack Event Booking Application

## 📌 Project Overview

EventEase is a full-stack Event Booking Application developed using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

The application aims to provide users with a convenient platform to explore events and manage event bookings through a user-friendly interface.

## 🎯 Project Objectives

- To develop a full-stack event booking application.
- To provide an easy-to-use interface for event management.
- To implement frontend and backend integration.
- To manage application data using MongoDB.
- To understand modern web development technologies.

## 🛠️ Technologies Used

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm

## 📂 Project Structure

```text
EventEase/
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── package.json
│   └── src/
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

*Note: Update this structure to match your actual project files.*

## ✨ Key Features

The application is designed to support the following functionality, depending on the features implemented:

- Event browsing
- Event details
- Event booking
- User registration and login
- Event management
- Database integration

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following software is installed:

- Node.js
- npm
- MongoDB
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/poomaris1234-maker/EventEase.git
```

### Step 2: Navigate to the Project

```bash
cd EventEase
```

### Step 3: Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 4: Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### Step 5: Configure Environment Variables

Create a `.env` file in the backend directory.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Do not upload your actual `.env` file or database credentials to GitHub.

### Step 6: Run the Application

Start the backend using the configured npm script:

```bash
npm start
```

Start the frontend in another terminal using its configured script:

```bash
npm run dev
```

*Note: Check your package.json files for the correct scripts.*

## 🗄️ Database

EventEase uses MongoDB for storing application data.

The backend communicates with the database to support the application's implemented functionality.

## 🔐 Security

- Environment variables are used for sensitive configuration.
- Database credentials should remain private.
- `.env` files should be excluded from GitHub.
- `node_modules` should not be uploaded.

## 🚀 Future Enhancements

- Online payment integration
- Event search and filtering
- Email notifications
- Booking history
- Admin dashboard
- Improved mobile responsiveness

## 👨‍💻 Project Information

- **Project Name:** EventEase
- **Project Type:** Full Stack Web Application
- **Technology Stack:** MERN
- **Repository:** https://github.com/poomari1607-code/Events
## 📜 License

No open-source license has currently been specified for this project.

## 🙏 Acknowledgement

This project was developed as a practical full-stack web development project to gain experience with the MERN Stack and modern web application development.
