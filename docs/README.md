# GenMind – Health

## 1. Project Overview

GenMind – Health is a web-based health and wellness tracking application. It allows registered users to record their daily wellness activities, manage personal health goals, view dashboard summaries, and review daily wellness insights.

The application provides a centralized interface for monitoring four main wellness areas: sleep, water intake, physical activity, and exercise.

The system uses a React-based frontend and a Node.js and Express backend. SQLite is used for data storage.

**Source files:**
- `frontend/src/App.jsx`
- `backend/server.js`
- `backend/database/db.js`
- `frontend/src/pages/TrackWellness.jsx`

## 2. Problem Addressed

Managing daily wellness information can be difficult when records of sleep, water consumption, physical activity, and exercise are maintained separately.

GenMind – Health is designed to provide a centralized system where users can record and review these daily activities. It also provides personal goal management and automatically generated daily wellness summaries based on recorded information.

This project focuses on organizing personal wellness records and making daily progress easier to review.

**Source files:**
- `frontend/src/pages/TrackWellness.jsx`
- `frontend/src/pages/MyGoals.jsx`
- `frontend/src/pages/Dashboard.jsx`
- `backend/controllers/aiController.js`

## 3. Project Objectives

The main objectives of GenMind – Health are:

1. To provide user registration and login functionality.
2. To allow users to record their daily sleep information.
3. To provide a system for recording daily water consumption.
4. To maintain records of physical activities, including steps and duration.
5. To allow users to record exercise details and calories burned.
6. To provide a dashboard displaying daily wellness information.
7. To allow users to create, update, and delete personal wellness goals.
8. To generate daily wellness summaries using recorded health information.
9. To provide a progress interface for reviewing previous wellness summaries.

**Source files:**
- `backend/controllers/authController.js`
- `backend/controllers/wellnessController.js`
- `backend/controllers/dashboardController.js`
- `backend/controllers/goalsController.js`
- `backend/controllers/aiController.js`
- `frontend/src/pages/Progress.jsx`

## 4. Target Users

The application is designed for individuals who want to organize and monitor their daily wellness activities.

Its intended users include:

- Individuals interested in monitoring their daily wellness.
- Users who want to maintain sleep and water consumption records.
- Individuals who want to monitor physical activity and exercise.
- Users interested in setting and managing personal wellness goals.
- Users who want to review their recorded wellness information.

The registration form collects the user's name, email, password, age, and gender.

**Source files:**
- `frontend/src/pages/Registration.jsx`
- `backend/controllers/authController.js`
- `backend/database/tables/table_01.sql`

## 5. Implemented Features

The following features are present in the project source code.

### 5.1 User Registration and Login

- New user registration.
- Email and password-based login.
- Input validation during registration.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Logout functionality.

**Source files:**
- `frontend/src/pages/Login.jsx`
- `frontend/src/pages/Registration.jsx`
- `backend/controllers/authController.js`
- `backend/middleware/authMiddleware.js`

### 5.2 Dashboard

- Displays daily sleep hours.
- Displays daily water consumption.
- Displays total steps.
- Displays exercise duration.
- Displays calories burned.
- Retrieves daily summary information from the backend.

**Source files:**
- `frontend/src/pages/Dashboard.jsx`
- `backend/controllers/dashboardController.js`

### 5.3 Wellness Tracking

Users can enter information in four categories:

**Sleep Tracking**
- Sleep date.
- Bedtime.
- Wake-up time.
- Total hours slept.

**Water Tracking**
- Record date.
- Water consumption in millilitres.

**Activity Tracking**
- Activity date.
- Activity type.
- Number of steps.
- Activity duration.

**Exercise Tracking**
- Exercise date.
- Exercise type.
- Exercise duration.
- Calories burned.

The frontend provides separate forms for these categories.

**Source files:**
- `frontend/src/pages/TrackWellness.jsx`
- `backend/controllers/wellnessController.js`

### 5.4 Goal Management

- Create personal wellness goals.
- Select a goal category.
- Set a target value.
- Specify start and end dates.
- View saved goals.
- Change goal status to Completed or Cancelled.
- Delete existing goals.
- Display counts of active, completed, and cancelled goals.

The backend supports Sleep, Water, Activity, and Exercise goal categories.

**Source files:**
- `frontend/src/pages/MyGoals.jsx`
- `backend/controllers/goalsController.js`
- `backend/routes/goalsRoutes.js`

### 5.5 Wellness Progress and Summaries

- Generate a daily wellness summary.
- Retrieve a summary for a selected date through the API.
- Retrieve previously saved summaries.
- Display the current day's wellness summary.
- Display a seven-day steps chart in the progress interface.

**Important implementation detail:** The current summary generation logic uses predefined conditions and thresholds applied to recorded wellness data. It does not demonstrate integration with an external generative AI model or AI service.

**Source files:**
- `frontend/src/pages/Progress.jsx`
- `backend/controllers/aiController.js`
- `backend/routes/aiRoutes.js`

## 6. Technology Stack

The project uses the following technologies and libraries.

| Technology | Purpose |
|---|---|
| React 19 | Frontend user interface |
| Vite 6 | Frontend development and build tool |
| JavaScript | Application programming |
| Tailwind CSS 3 | Interface styling |
| Node.js | Backend runtime |
| Express 5 | Backend API framework |
| SQLite | Database management |
| sqlite3 | SQLite database connection |
| Axios | Frontend API communication |
| JSON Web Token | User authentication |
| bcryptjs | Password hashing |
| Chart.js | Data visualization |
| react-chartjs-2 | React chart integration |
| React Router | Frontend navigation |
| Lucide React | Interface icons |
| dotenv | Environment variable management |
| CORS | Cross-origin request handling |

**Source files:**
- `frontend/package.json`
- `backend/package.json`
- `frontend/vite.config.js`
- `frontend/tailwind.config.js`
- `backend/server.js`

## 7. Project Folder Structure

The project is divided into two main parts: frontend and backend.

```text
genMind-health-main/
│
├── README.md
│
├── backend/
│   │
│   ├── config/
│   │   └── config.js
│   │
│   ├── controllers/
│   │   ├── aiController.js
│   │   ├── authController.js
│   │   ├── dashboardController.js
│   │   ├── goalsController.js
│   │   ├── wellnessController.js
│   │   └── index.js
│   │
│   ├── database/
│   │   ├── db.js
│   │   └── tables/
│   │       ├── table_01.sql
│   │       ├── table_02.sql
│   │       ├── table_03.sql
│   │       ├── table_04.sql
│   │       ├── table_05.sql
│   │       ├── table_06.sql
│   │       └── table_07.sql
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── index.js
│   │
│   ├── routes/
│   │   ├── aiRoutes.js
│   │   ├── authRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── goalsRoutes.js
│   │   ├── wellnessRoutes.js
│   │   └── index.js
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── MainLayout.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── MyGoals.jsx
│   │   │   ├── Progress.jsx
│   │   │   ├── Registration.jsx
│   │   │   └── TrackWellness.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
└── docs/
    ├── README.md
    └── AI_Implementation_Log.md
```

**Source:** Project directory structure and the corresponding source files.

## 8. Database Overview

GenMind – Health uses SQLite as its database.

The database connection is configured in `backend/database/db.js`. The application uses SQL queries to insert, retrieve, update, and delete records.

The project provides seven SQL table definitions.

| Table | Purpose |
|---|---|
| Users | Stores user account information |
| Sleep_Records | Stores sleep information |
| Water_Records | Stores water consumption records |
| Activity_Records | Stores physical activity information |
| Exercise_Records | Stores exercise information |
| Goals | Stores personal wellness goals |
| AI_Summaries | Stores generated daily wellness summaries |

### Database Relationships

- Each user has an individual user ID.
- Wellness records are associated with users through user IDs.
- Goals are associated with their respective users.
- Daily summaries are associated with their respective users.
- Foreign key constraints are included in the SQL definitions.

The database connection enables foreign key enforcement using SQLite's `PRAGMA foreign_keys = ON` statement.

**Source files:**
- `backend/database/db.js`
- `backend/database/tables/table_01.sql`
- `backend/database/tables/table_02.sql`
- `backend/database/tables/table_03.sql`
- `backend/database/tables/table_04.sql`
- `backend/database/tables/table_05.sql`
- `backend/database/tables/table_06.sql`
- `backend/database/tables/table_07.sql`

**Database setup note:** The source code does not include an automatic database schema initialization process. The SQL files are provided separately. Also, `table_03.sql` contains a foreign-key reference to `User` instead of `Users`, and defines `water_amount_ml`, whereas the wellness controller uses `amount_ml`. These inconsistencies should be corrected before treating water tracking as fully operational.

## 9. Authentication Overview

The project implements JSON Web Token (JWT)-based authentication.

The authentication process includes the following steps:

1. A new user submits registration information.
2. The backend validates the submitted information.
3. The password is hashed using bcryptjs before storage.
4. An existing user submits an email and password to log in.
5. The backend compares the submitted password with the stored password hash.
6. A JWT token is generated after successful authentication.
7. The token is returned to the frontend.
8. The frontend stores the token in browser local storage.
9. Axios automatically attaches the token to protected API requests.
10. Backend authentication middleware verifies the token before allowing access to protected routes.

The JWT token has a configured expiration period of one day.

**Source files:**
- `backend/controllers/authController.js`
- `backend/middleware/authMiddleware.js`
- `backend/routes/dashboardRoutes.js`
- `backend/routes/wellnessRoutes.js`
- `backend/routes/goalsRoutes.js`
- `backend/routes/aiRoutes.js`
- `frontend/src/services/api.js`
- `frontend/src/pages/Login.jsx`

## 10. Configuration Notes

### Backend Configuration

The backend loads environment variables through the dotenv package.

The following configuration values are referenced:

| Variable | Purpose |
|---|---|
| PORT | Backend server port; defaults to 5000 |
| JWT_SECRET | Secret key used to sign and verify JWT tokens |

A `.env` file should be configured inside the backend directory.

Example configuration:

```env
PORT=5000
JWT_SECRET=your_private_secret_key
```

The example values above are configuration placeholders, not existing project credentials.

The backend checks whether `JWT_SECRET` is configured and displays a warning if it is missing.

**Source files:**
- `backend/server.js`
- `backend/controllers/authController.js`
- `backend/middleware/authMiddleware.js`

### Frontend Configuration

The frontend Axios instance currently uses:

```javascript
baseURL: "http://localhost:5000/api"
```

Therefore, the backend is expected to run on port 5000 for the current frontend configuration.

**Source file:** `frontend/src/services/api.js`

## 11. How to Run the Project

### Prerequisites

- Node.js
- npm
- A code editor such as Visual Studio Code

The project does not specify a minimum Node.js version.

### Step 1: Extract the Project

Extract the `genMind-health-main.zip` file to your computer.

Open the extracted project folder in Visual Studio Code.

### Step 2: Install Backend Dependencies

Open a terminal and navigate to the backend directory:

```bash
cd backend
```

Install the required packages:

```bash
npm install
```

**Source file:** `backend/package.json`

### Step 3: Configure Environment Variables

Create a `.env` file inside the backend directory.

Add the following configuration:

```env
PORT=5000
JWT_SECRET=your_private_secret_key
```

Use a private secret value for JWT authentication.

**Source file:** `backend/server.js`

### Step 4: Prepare the Database

The SQLite connection uses the following database path:

```text
backend/database/genmind.db
```

The database file is created by SQLite when the connection is opened if it does not already exist.

The seven SQL table definitions are located in:

```text
backend/database/tables/
```

The schema must be initialized separately because the current backend does not execute these SQL files automatically.

Before initializing the schema, correct the inconsistencies identified in Section 8.

**Source files:**
- `backend/database/db.js`
- `backend/database/tables/`

### Step 5: Start the Backend Server

From the backend directory, run:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

The development command uses nodemon, while the start command uses Node.js directly.

The backend is configured to listen on port 5000 by default.

**Source file:** `backend/package.json`

### Step 6: Install Frontend Dependencies

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the required packages:

```bash
npm install
```

**Source file:** `frontend/package.json`

### Step 7: Start the Frontend

Run the following command:

```bash
npm run dev
```

Vite starts the frontend development server.

Open the local URL displayed in the terminal to access the application.

**Source file:** `frontend/package.json`

### Step 8: Access the Application

The application provides the following navigation paths:

- `/login` – User login.
- `/register` – New user registration.
- `/dashboard` – Daily wellness dashboard.
- `/track-wellness` – Wellness record management.
- `/my-goals` – Personal goal management.
- `/progress` – Wellness summaries and progress.

The dashboard, wellness tracking, goals, and progress pages are protected by frontend route authentication.

**Source file:** `frontend/src/App.jsx`

## 12. Known Limitations

The following limitations are identifiable from the current source code:

1. **Database initialization:** The project does not include an automatic process for creating database tables.

2. **Water database inconsistency:** The water table SQL definition and backend controller use different column names. The foreign-key reference in the SQL file also uses an inconsistent user table name.

3. **AI implementation:** Daily wellness summaries use predefined conditions and thresholds rather than an integrated generative AI model.

4. **Fixed API address:** The frontend API base URL is hardcoded to localhost, which limits configuration flexibility.

5. **Dashboard chart data:** The weekly chart in the dashboard contains predefined sample values rather than retrieving its chart data from actual historical records.

6. **Progress data consistency:** The backend returns summary fields using `summary_date`, while some frontend progress calculations refer to `date`. This requires alignment for accurate historical chart data.

7. **Goal category consistency:** The frontend goal form includes a `Steps` option, whereas the backend accepts `Activity` as the goal category. These values should be aligned.

8. **Configuration file:** `backend/config/config.js` is currently empty. The actual database and server configuration are handled in other files.

9. **No verified deployment configuration:** The provided project source does not establish a production deployment environment or deployment URL.

10. **Testing evidence:** The provided source package does not include documented test results demonstrating successful end-to-end operation.

**Source files:**
- `backend/database/db.js`
- `backend/database/tables/table_03.sql`
- `backend/controllers/wellnessController.js`
- `backend/controllers/aiController.js`
- `frontend/src/services/api.js`
- `frontend/src/pages/Dashboard.jsx`
- `frontend/src/pages/Progress.jsx`
- `frontend/src/pages/MyGoals.jsx`
- `backend/config/config.js`

## 13. Future Improvements

The following improvements are proposed for future development. They are not presented as currently implemented functionality.

1. Integrate a suitable generative AI service for more advanced wellness insights.
2. Improve database initialization through an automated schema setup or migration system.
3. Correct database schema inconsistencies and ensure all database tables match backend queries.
4. Make the API base URL configurable through environment variables.
5. Replace predefined dashboard chart values with actual historical wellness records.
6. Improve historical progress calculations and ensure consistent API response fields.
7. Align goal categories between the frontend and backend.
8. Add automated testing for authentication, wellness tracking, goals, and summary generation.
9. Improve application security through additional production-level security controls.
10. Introduce deployment configuration for hosting the application in a production environment.

## 14. Conclusion

GenMind – Health provides a web-based platform for managing personal wellness information. Its implemented modules cover user authentication, daily wellness tracking, dashboard summaries, personal goal management, and rule-based daily wellness insights.

The project uses React, Node.js, Express, SQLite, and supporting JavaScript libraries to provide its frontend and backend functionality.

Further improvements to database consistency, AI integration, historical data visualization, testing, and deployment can help make the application more complete and reliable.

**Project:** GenMind – Health  
**Type:** Web-Based Health and Wellness Tracking Application  
**Frontend:** React and Vite  
**Backend:** Node.js and Express  
**Database:** SQLite