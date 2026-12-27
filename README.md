# ApplyMate – Job Application Tracker

## 1. Project Overview

ApplyMate is a MERN stack web application designed to help students and job seekers organize and track their internship and job applications in one place.

It provides a centralized dashboard to monitor application progress, manage application details, and keep track of different opportunities.

## 2. Features

- **Dashboard:** View total applications and application status statistics.
- **Application Management:** Add, view, edit, and delete applications.
- **Search:** Search applications by relevant details.
- **Filtering:** Filter applications by status and job type.
- **Sorting:** Sort applications by newest and oldest.
- **Status Tracking:** Track application progress.
- **User Interface:** Separate Dashboard and Applications pages.
- **Login and Registration:** Basic browser-based demo authentication.
- **Database Persistence:** Store application records in MongoDB.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB Atlas | Database |
| Mongoose | MongoDB object modeling |
| JavaScript | Application logic |
| CSS | Styling |

## 4. Project Structure

```text
ApplyMate/
│
├── client/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
│
└── README.md
```

## 5. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## 6. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | Retrieve applications |
| POST | /api/applications | Add an application |
| PUT | /api/applications/:id | Update an application |
| DELETE | /api/applications/:id | Delete an application |

## 7. Authentication Note

The current login and registration functionality is a frontend demonstration using browser localStorage. It is not production-grade authentication. Passwords are not securely stored, and application records are not isolated by user.

## 8. Testing

The following application operations were manually checked:

- Adding an application.
- Viewing saved applications.
- Editing application details.
- Updating application status.
- Deleting an application.
- Searching and filtering applications.
- Sorting applications by date.
- Checking database persistence after refreshing.

## 9. AI-Assisted Development

CodeZero AI was used during development to assist with backend implementation and code generation.

The generated implementation was reviewed and manually tested, including database connectivity and application CRUD operations.

## 10. Future Improvements

- Secure authentication using JWT and password hashing.
- User-specific application records.
- Application reminders and notifications.
- Resume and document management.
- Deployment to a cloud hosting platform.

## 11. Author

Developed as a MERN stack project for a software development internship assessment.