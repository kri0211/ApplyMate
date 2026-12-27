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

## 5. Application Screenshots

### Login Page
![ApplyMate Login](screenshots/login.png)

### Dashboard
![ApplyMate Dashboard](screenshots/dashboard.png)

### Applications Page
![Applications List](screenshots/applications.png)

### Add Application
![Add Application Form](screenshots/add-application.png)

## 6. Installation and Setup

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

## 7. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | Retrieve applications |
| POST | /api/applications | Add an application |
| PUT | /api/applications/:id | Update an application |
| DELETE | /api/applications/:id | Delete an application |

## 8. Authentication Note

The current login and registration functionality is a frontend demonstration using browser localStorage. It is not production-grade authentication. Passwords are not securely stored, and application records are not isolated by user.

## 9. Testing

The following application operations were manually checked:

- Adding an application.
- Viewing saved applications.
- Editing application details.
- Updating application status.
- Deleting an application.
- Searching and filtering applications.
- Sorting applications by date.
- Checking database persistence after refreshing.

## 10. AI-Assisted Development Using Code0

Code0 was used as an AI development assistant during the backend development of ApplyMate. It helped with understanding the backend architecture, generating code, and organizing the implementation.

### Development Activities

**1. Backend Architecture and Project Structure**

- Used Code0 to assist in planning the Express and Mongoose backend structure.
- Created separate folders for configuration, models, routes, controllers, and middleware.
- Independently reviewed the generated project structure.

**2. MongoDB Integration**

- Used Code0 to assist with configuring the MongoDB Atlas connection using Mongoose.
- Implemented environment variables for database configuration.
- Independently verified that the backend successfully connected to MongoDB Atlas.

**3. REST API Development**

- Used Code0 to assist with implementing REST API endpoints for application management.
- Developed operations to create, retrieve, update, and delete application records.
- Tested the endpoints and verified their responses.

**4. Error Handling and Server Configuration**

- Used Code0 to assist with Express server configuration and centralized error-handling middleware.
- Reviewed the middleware and server setup.
- Verified that the backend started successfully.

### Independent Verification

The generated implementation was independently checked by:

- Starting the backend using `npm run dev`.
- Verifying the MongoDB Atlas connection.
- Testing GET, POST, PUT, and DELETE operations.
- Checking that application records persisted after refreshing the frontend.

Code0 assisted with development, while implementation review and functional verification were performed independently.


## 11. Future Improvements

- Secure authentication using JWT and password hashing.
- User-specific application records.
- Application reminders and notifications.
- Resume and document management.
- Deployment to a cloud hosting platform.

## 12. Author

Developed as a MERN stack project for a software development internship assessment.