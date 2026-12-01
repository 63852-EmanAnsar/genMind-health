# **GenMind – Health: Installation Guide**

**Project type:** Web-Based Health and Wellness Tracking Application\
**Frontend:** React 19 + Vite\
**Backend:** Node.js + Express\
**Database:** SQLite\
**Installation method:** Local installation on Windows using Visual Studio Code

## **1. Project Requirements**

Before installing the project, prepare the following software.

| Software                  | Purpose                                                    |
| ------------------------- | ---------------------------------------------------------- |
| Node.js                   | Runs the frontend and backend                              |
| npm                       | Installs project dependencies                              |
| Visual Studio Code        | Opens and manages project files                            |
| Web browser               | Opens the application                                      |
| SQLite command-line tools | Optional method for initializing and checking the database |

**Important:** The project does not specify a minimum Node.js version in either `package.json`. Use a current Node.js LTS release compatible with the project's dependencies.

### **Step 1.1: Install Node.js**

1. Open the official Node.js website.
2. Visit [Node.js official website](https://nodejs.org/?utm_source=chatgpt.com).
3. Download the LTS version.
4. Run the downloaded installer.
5. Follow the installation instructions.
6. Keep the npm installation option enabled.
7. Complete the installation.

[How to install node.js on Windows](https://images.openai.com/static-rsc-4/GZolESvWbiO76280Y9Y5kr9JMYmTzJtQPGLeHbCCGsr4XpwADkuflm-HyKgrDLaPtPJp9Zm3SaOKpyXm0SwZSk3h-qRSSVikYUcYGDgOsqIhLVqxx1qfVqsTwIO3tqPBB7XulXH4yx5OUIJsKL2CZ3fn6l_sINEkquzoye3DHBg?purpose=inline)

[stechies.com](https://www.stechies.com/install-nodejs/?utm_source=chatgpt.com)

### **Step 1.2: Verify Node.js and npm**

1. Open Command Prompt or the Visual Studio Code terminal.
2. Enter:

```
node -v
```

3. Press Enter.
4. Check the installed Node.js version.
5. Enter:

```
npm -v
```

6. Press Enter.
7. Check the npm version.

If both commands display version numbers, Node.js and npm are available.

[Install CLI Agents on Windows — A Step-by-Step Guide | Jingnan Liu](https://images.openai.com/static-rsc-4/6Rl0GNXFWetZFXfagCYoqxuxBKtO91q5R7GCxzkqAoLCa1MYfER_hD9w_qJaqnENCdatmxH5KNGUnCX8UNIqA-e9yDDBfpKoCpwYJj0Xe88pbUXQkLuYXFnc-bWb_A4Os1DNNoM9ZxcB3tqJ624z8i1yTsMnzIq-y5BWh-5zugQ?purpose=inline)

[jingnanliu.com](https://www.jingnanliu.com/cli-agents-on-windows/?utm_source=chatgpt.com)

## **2. Download and Extract the Project**

### **Step 2.1: Extract the ZIP File**

1. Locate your downloaded `genMind-health-main.zip` file.
2. Right-click the ZIP file.
3. Select **Extract All**.
4. Choose a location on your computer.
5. Click **Extract**.

You should now have a folder named:

```
genMind-health-main
```

### **Step 2.2: Open the Project in Visual Studio Code**

1. Open Visual Studio Code.
2. Click **File**.
3. Select **Open Folder**.
4. Locate the extracted `genMind-health-main` folder.
5. Select the folder.
6. Click **Select Folder**.

The project should appear in the Explorer panel.

[How to Build Your Own Developer Portfolio Website with HTML, CSS, and JavaScript](https://images.openai.com/static-rsc-4/vDBwmlTVbxfr0s2zDZXZ170xc-kaZnzT9UZwi8GB9rRwu3C6HZy2lHpJiefVIq3J2Q9INKvI45YO8w2BCCjSExko6In6A0sGJUwWho7QToUE_8RQOxbJOgYH04k3d5BaBC-atvjmuWlwT7Valu6x0o9AggxHOpfUj-U058zEhkw?purpose=inline)

[freecodecamp.org](https://www.freecodecamp.org/news/how-to-build-a-developer-portfolio-website/?utm_source=chatgpt.com)

### **Step 2.3: Understand the Project Structure**

The project contains two main application folders.

```
genMind-health-main/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── database/
│   │   ├── db.js
│   │   └── tables/
│   ├── middleware/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── docs/
```

- `frontend`: Contains the user interface and application pages.
- `backend`: Contains server logic, API routes, controllers, and authentication.
- `database`: Contains the SQLite connection and SQL table definitions.
- `docs`: Contains project documentation.

**Source:** Actual project directory structure.

## **3. Backend Installation**

The backend handles user registration, login, wellness records, goals, dashboard information, and daily summaries.

### **Step 3.1: Open the Backend Folder**

1. In Visual Studio Code, open the terminal.
2. Select **Terminal → New Terminal**.
3. Enter:

```
cd backend
```

4\. Press Enter.

Your terminal should now be inside the backend directory.

### **Step 3.2: Install Backend Dependencies**

Enter:

```
npm install
```

Press Enter and wait for the installation to finish.

The backend dependencies are defined in:

`backend/package.json`

The installed packages include:

| Package      | Purpose                                        |
| ------------ | ---------------------------------------------- |
| Express      | Backend server                                 |
| SQLite3      | Database connection                            |
| bcryptjs     | Password hashing                               |
| jsonwebtoken | JWT authentication                             |
| cors         | Cross-origin requests                          |
| dotenv       | Environment configuration                      |
| nodemon      | Automatic server restarting during development |

Do not install these packages individually; `npm install` reads the project's package file.

[Your First Node App | Neurosity SDK](https://images.openai.com/static-rsc-4/Nu9HtGgDxIdCykE0qp_wQMhUNnOBRs4mdZJUWlpSWLmD5kCsP1mY47YLA4iUEcQQ4yD-w5cnFVTiLFhwx0Iut_x1ta0p9ThsAzIdQtojFIYHuxk4cpop1qvdgrJYZWv5VQgvUpOQ0APKb6tXFSzlGcql0TbU1xZgXYDafs1Y0yo?purpose=inline)

[docs.neurosity.co](https://docs.neurosity.co/docs/tutorials/your-first-node-app/?utm_source=chatgpt.com)

## **4. Backend Configuration (.env File)**

The backend requires an environment configuration file for JWT authentication.

### **Step 4.1: Create the .env File**

1. In Visual Studio Code, locate the `backend` folder.
2. Right-click the `backend` folder.
3. Select **New File**.
4. Name the file:

```
.env
```

5. Open the file.
6. Add the following configuration:

```
PORT=5000
JWT_SECRET=your_private_secret_key
```

7\. Save the file.

Required configuration

**Explanation**

| Variable     | Purpose                                                   |
| ------------ | --------------------------------------------------------- |
| `PORT=5000`  | Sets the backend server port                              |
| `JWT_SECRET` | Secret key used for generating and verifying login tokens |

Replace `your_private_secret_key` with a private, randomly generated secret. Do not share it or upload your `.env` file publicly.

**Important configuration detail:** The backend uses `require('dotenv').config()` in `backend/server.js`. Run backend commands from the `backend` directory so that the `.env` file is found at the expected location.

The `backend/config/config.js` file is empty in the supplied project. You do not need to put these settings there.

### **Step 4.2: Check the Backend Configuration**

Your backend folder should now look like this:

```
backend/
│
├── .env
├── config/
│   └── config.js
├── controllers/
├── database/
├── middleware/
├── routes/
├── server.js
└── package.json
```

## **5. Database Setup (SQLite)**

GenMind – Health uses SQLite to store user accounts, wellness records, goals, and daily summaries.

The database connection is configured in:

```
backend/database/db.js
```

The database file is expected at:

```
backend/database/genmind.db
```

**Important:** The backend creates or opens the SQLite database file automatically, but it does not automatically execute the seven SQL table files. You must initialize the tables before using the application.

### **Step 5.1: Understand the Database Tables**

The project provides seven SQL files.

| SQL file       | Database table   |
| -------------- | ---------------- |
| `table_01.sql` | Users            |
| `table_02.sql` | Sleep_Records    |
| `table_03.sql` | Water_Records    |
| `table_04.sql` | Activity_Records |
| `table_05.sql` | Exercise_Records |
| `table_06.sql` | Goals            |
| `table_07.sql` | AI_Summaries     |

All seven files are located inside:

```
backend/database/tables/
```

### **Step 5.2: Check an Important Database Issue**

Before initializing the database, correct the following inconsistencies in the supplied `table_03.sql` file.

**Issue 1: Incorrect foreign-key table name**

Current definition:

```
FOREIGN KEY (user_id) REFERENCES User(user_id)
```

The actual users table is named `Users`.

Correct it to:

```
FOREIGN KEY (user_id) REFERENCES Users(user_id)
```

**Issue 2: Incorrect water column name**

Current definition:

```
water_amount_ml INTEGER NOT NULL
```

The backend controller uses:

```
amount_ml
```

Change the SQL column to:

```
amount_ml INTEGER NOT NULL CHECK (amount_ml > 0)
```

This correction is necessary because the water controller inserts and retrieves records using `amount_ml`.

Save the corrected `table_03.sql` file.

Database correction required

Without these corrections, water record operations may fail even when the server starts successfully.

### **Step 5.3: Initialize the Database**

One option is to use the SQLite command-line tools.

If SQLite CLI is installed:

1. Open a new terminal.
2. Navigate to the backend folder:

```
cd backend
```

3\. Open the SQLite database:

```
sqlite3 database/genmind.db
```

4\. Execute the first SQL file:

```
.read database/tables/table_01.sql
```

5\. Execute the second SQL file:

```
.read database/tables/table_02.sql
```

6\. Continue with the remaining files:

```
.read database/tables/table_03.sql
.read database/tables/table_04.sql
.read database/tables/table_05.sql
.read database/tables/table_06.sql
.read database/tables/table_07.sql
```

7\. Check the created tables:

```
.tables
```

You should see:

```
Users
Sleep_Records
Water_Records
Activity_Records
Exercise_Records
Goals
AI_Summaries
```

8\. Exit SQLite:

```
.quit
```

[Create and manipulate SQLite tables within Python — A must-have skill for data scientists | by Tasos Pardalis | Road to Full Stack Data Science | Medium](https://images.openai.com/static-rsc-4/OMDeK8sxlftfRRP85x6WmvJfhPnwiWiJgQN1b4v8F1NGmNYYx9Yo0NfIaUTMg4dH0C-B09-3cbdC0RqALIAxR4PlmUCrQixJ2g5eUlpZy7-Up0lUMLY2T0Ok6K9rI7kPsc0LobXKh3onAa0z7nRhTP5hHmSq9v43Qj5chJfkyOE?purpose=inline)

[medium.com](https://medium.com/road-to-full-stack-data-science/create-and-manipulate-sqlite-tables-within-python-a-must-have-skill-for-data-scientists-3c12474fa050?utm_source=chatgpt.com)

**Note:** The SQLite command-line application is a separate utility; it is not listed as a project npm dependency. The project's backend dependency is `sqlite3`.

### **Step 5.4: Verify the Database File**

After initialization, check this location:

```
backend/database/genmind.db
```

The database file should exist.

The application uses this file when connecting to SQLite.

## **6. Frontend Installation**

The frontend provides the visual interface used by application users.

It is developed using React and Vite.

### **Step 6.1: Open a Second Terminal**

Keep the backend terminal available.

1. In Visual Studio Code, select **Terminal**.
2. Click **New Terminal**.
3. Enter:

```
cd frontend
```

4\. Press Enter.

Make sure the terminal is inside the frontend directory.

### **Step 6.2: Install Frontend Dependencies**

Enter:

```
npm install
```

Press Enter and wait until the installation finishes.

The dependencies are defined in:

`frontend/package.json`

The main packages include:

| Package          | Purpose                        |
| ---------------- | ------------------------------ |
| React            | Builds the user interface      |
| React DOM        | Renders React components       |
| Vite             | Runs the development server    |
| React Router DOM | Handles page navigation        |
| Axios            | Communicates with backend APIs |
| Chart.js         | Creates charts                 |
| React Chart.js 2 | Integrates charts with React   |
| Lucide React     | Provides interface icons       |
| Tailwind CSS     | Provides styling               |

### **Step 6.3: Check Frontend API Configuration**

Open:

```
frontend/src/services/api.js
```

The project currently contains:

```
const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});
```

This means the frontend sends API requests to:

```
http://localhost:5000/api
```

Therefore, the backend must be running on port `5000` unless you also update the frontend configuration.

**No frontend&#x20;**`.env`**&#x20;configuration is currently required by the supplied code.**

## **7. Run the GenMind – Health Application**

After installing dependencies and preparing the database, you can start the application.

You need two running terminal sessions.

### **Step 7.1: Start the Backend**

1. Open the first terminal.
2. Navigate to the backend folder:

```
cd backend
```

3\. Run:

```
npm run dev
```

Alternatively, use:

```
npm start
```

4\. Wait for the server startup message.

The expected message is:

```
GenMind server running on http://localhost:5000
```

The database connection should also display:

```
Connected to GenMind SQLite Database.
Foreign keys enabled.
```

[How to start a project with node.js and Express.js — For beginners | by Kushan Madhusanka | Medium](https://images.openai.com/static-rsc-4/mRfEbMPoLnIBN7IPfVxPf0DM0tYgx1FbJbN6y36LA05cD4WQDBpinQIsOz4QFCO3TkyKyzLDj4BMX4Nz3V3dpbUtQYE30rBfiz7Z6ZmIv78Z2jZHau90Jv6WovtO2YuwCjQmWh1UASds-N8ZX1MOWq2zIGfbTLJj4IrzekHpU4k?purpose=inline)

[kusham1998.medium.com](https://kusham1998.medium.com/how-to-start-a-project-with-node-js-and-express-js-for-beginners-95f0648c1224?utm_source=chatgpt.com)

**Source:** `backend/package.json`, `backend/server.js`, `backend/database/db.js`.

### **Step 7.2: Check the Backend Health**

Open your web browser.

Enter:

[http://localhost:5000/api/health](http://localhost:5000/api/health?utm_source=chatgpt.com)

If the backend is running, the response should be:

```
{
  "status": "ok",
  "message": "GenMind API running"
}
```

This confirms that the backend health-check route is responding. It does not confirm that all database tables or application features are working.

### **Step 7.3: Start the Frontend**

1. Return to Visual Studio Code.
2. Open the second terminal.
3. Navigate to the frontend folder:

```
cd frontend
```

4\. Run:

```
npm run dev
```

5. Wait for Vite to start.
6. Read the local development URL displayed in the terminal.

The default Vite development address is usually:

```
http://localhost:5173/
```

The supplied `vite.config.js` does not override the default port.

[Tooling: Using Vite to create a new React app](https://images.openai.com/static-rsc-4/-Y2UTzpxSWuoPjSqKgl2fa1_qj6T4QZ1avMaaVwAC5wkLybHfmmEDXizdt4xGJgLembNV6KMwaqvXjNtas5EuReykBmTX9rUrOg4fUk3vUtHBRqvy58ydneCQ3xeRQRGjGweeMrqA0SCX3r9F503Ugc0QAvL_ZCxM1Pf77CdiyU?purpose=inline)

[thevalleyofcode.com](https://thevalleyofcode.com/lesson/react-tooling/vite-react-app/?utm_source=chatgpt.com)

### **Step 7.4: Open the Application**

1. Open Google Chrome or another web browser.
2. Enter the frontend URL displayed in the terminal.
3. Press Enter.
4. Wait for the application to load.
5. The Login page should appear.

[Poovarasan](https://images.openai.com/static-rsc-4/ovmowA9iTc8pMuiFf8-D2LrZWF3MHqzyWrP1rrK2imlGYpiA9aEC2bWFvDMBKcA-KbG8-OrBVh3Zg6Vwc1XBcSEZP5Gd69rZD4KnwXDbnnIPdC_af6BZXBXeE1cmjD3kvwofN0bQonFBnAFr8cH_a1A01sbvjK9kuwamUh2DyNs?purpose=inline)

[poovarasan.dev](https://www.poovarasan.dev/?utm_source=chatgpt.com)

## **8. First-Time Application Setup**

Once both servers are running, follow these steps to check the main application flow.

### **Step 8.1: Register a New User**

1. Open the application in your browser.
2. On the Login page, click **Register**.
3. Enter your name.
4. Enter your email address.
5. Create a password.
6. Enter your age.
7. Select your gender.
8. Click **Create Account**.
9. After successful registration, return to the Login page.

### **Step 8.2: Log In**

1. Enter your registered email address.
2. Enter your password.
3. Click **Login**.
4. The application should redirect you to the Dashboard.

### **Step 8.3: Check Main Application Pages**

After login, check the following pages:

| Page           | What to verify                            |
| -------------- | ----------------------------------------- |
| Dashboard      | Daily wellness information                |
| Track Wellness | Sleep, Water, Activity and Exercise forms |
| My Goals       | Goal creation and management              |
| Progress       | Daily summary and previous summaries      |

First-time verification

Test each feature separately. A working login does not automatically mean that all database operations are working.

## **9. Common Installation Errors and Solutions**

| Error                                     | Possible solution                                                                       |
| ----------------------------------------- | --------------------------------------------------------------------------------------- |
| `node is not recognized`                  | Install Node.js and restart the terminal.                                               |
| `npm is not recognized`                   | Check that npm was installed with Node.js.                                              |
| `Cannot find module`                      | Run `npm install` in the relevant folder.                                               |
| `EADDRINUSE: 5000`                        | Another application is already using port 5000.                                         |
| `JWT_SECRET is missing`                   | Create the backend `.env` file and configure JWT_SECRET.                                |
| `SQLITE_ERROR: no such table`             | Initialize the database tables.                                                         |
| `SQLITE_ERROR: no such column: amount_ml` | Correct the water table column name.                                                    |
| Login does not work                       | Check the backend, database initialization, and JWT configuration.                      |
| Frontend cannot connect to backend        | Make sure the backend is running on port 5000 and check `frontend/src/services/api.js`. |
| Water records cannot be saved             | Check the `table_03.sql` corrections and database schema.                               |

## **10. How to Stop the Application**

When you finish using GenMind – Health:

1. Return to the Visual Studio Code terminal running the frontend.
2. Press `Ctrl + C`.
3. Return to the terminal running the backend.
4. Press `Ctrl + C`.
5. Both development servers will stop.

Your SQLite database file remains stored on your computer.

## **11. Important Configuration and Database Notes**

Before considering the installation complete, remember:

- The project uses SQLite, not MySQL or MongoDB.
- The database file is `backend/database/genmind.db`.
- The SQL table definitions must be initialized separately.
- The backend requires `PORT` and `JWT_SECRET` configuration.
- The frontend currently connects to `http://localhost:5000/api`.
- The database connection enables SQLite foreign-key enforcement.
- The water table requires the corrections described in Section 5.
- The supplied project does not include a production deployment configuration.

## **12. Final Installation Checklist**

Use this checklist to confirm that you have completed the installation steps.

**Installation progress**

# **0/14**

Installed Node.js and npm

Extracted GenMind – Health ZIP file

Opened the project in Visual Studio Code

Installed backend dependencies

Created backend/.env file

Corrected the water table SQL inconsistencies

Initialized all seven database tables

Confirmed backend/database/genmind.db exists

Installed frontend dependencies

Started the backend server

Checked the backend health endpoint

Started the frontend server

Opened the application in a browser

Tested registration and login

Reset checklist

## **13. Conclusion**

GenMind – Health can be run locally by installing the frontend and backend dependencies, configuring JWT authentication, initializing the SQLite database, and starting both development servers.

The frontend and backend must remain running simultaneously while using the application.

**Main commands for future use**

**Terminal 1 – Backend**

```
cd backend
npm run dev
```

**Terminal 2 – Frontend**

```
cd frontend
npm run dev
```

**Open in browser**

```
http://localhost:5173/
```

&#x20;Copy running commands

**Project documentation source files:**

- `backend/package.json`
- `frontend/package.json`
- `backend/server.js`
- `backend/database/db.js`
- `backend/database/tables/`
- `backend/controllers/`
- `frontend/src/services/api.js`
- `frontend/vite.config.js`

*Installation guide status: Prepared from the supplied source code. Successful installation and live execution have not been independently verified.*