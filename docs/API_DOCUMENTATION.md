The API reference below is based on the actual uploaded genMind-health-main.zip backend source code. I inspected the Express route files, route mounting, controllers, authentication middleware, and server configuration.

The documentation distinguishes between:
- Implemented endpoints: Routes actually registered in Express.
- Authentication: Whether the route requires a JWT Bearer token.
- Validation: Checks explicitly performed by the controllers.
- Responses: The JSON structures and HTTP status codes returned by the source code.
GenMind – Health: API Reference
Source-code based
REST API
Express.js

1. API Overview
Base URL (local configuration):
http://localhost:5000/api


All endpoints use the /api prefix, which is mounted in backend/server.js.
API group	Base path	Authentication
Authentication	/auth	Not required
Wellness	/wellness	Required
Goals	/goals	Required
Dashboard	/dashboard	Required
AI Summary	/ai	Required

Common request requirements
- Request bodies are JSON.
- The server enables JSON parsing through express.json().
- Protected routes require an Authorization header.
- The token must use the Bearer format.
Example:
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json


The authentication middleware verifies the JWT using JWT_SECRET and attaches its decoded information to req.user.

Source files:
- backend/server.js
- backend/routes/index.js
- backend/middleware/authMiddleware.js
2. Authentication API
Authentication endpoints allow users to register and log in.

Both endpoints are public and do not require an existing JWT token.
2.1 Register User
POST
 /auth/register
Property	Details
HTTP method	POST
Exact path	/api/auth/register
Authentication	Not required
Query parameters	None
Request body	JSON

Request body fields
Field	Type	Required
name	String	Yes
email	String	Yes
password	String	Yes
age	Number or numeric value	Yes
gender	String	Yes

Validation rules
1. All five fields must be provided.
2. Name must be a non-empty string.
3. Email must have a valid email format.
4. Password must be a string containing at least 6 characters.
5. Age must be an integer between 1 and 120.
6. Gender must be Male, Female, or Other.
7. Email is trimmed and converted to lowercase.
8. An already registered email is rejected.
9. Password is hashed using bcryptjs before storage.
Success response
201 Created
{
  "message": "User registered successfully",
  "user_id": 1
}


Error status codes
Status	Condition	Response field
400	Missing or invalid registration information	error
409	Email already registered	error
500	Internal server error	error

Illustrative request example (not a test result):
POST /api/auth/register
Content-Type: application/json


{
  "name": "Ali Khan",
  "email": "ali@example.com",
  "password": "secure123",
  "age": 25,
  "gender": "Male"
}


Source: backend/routes/authRoutes.js, backend/controllers/authController.js
2.2 Login User
POST
 /auth/login
Property	Details
HTTP method	POST
Exact path	/api/auth/login
Authentication	Not required
Query parameters	None
Request body	JSON

Request body fields
Field	Type	Required
email	String	Yes
password	String	Yes

Validation rules
1. Email and password are required.
2. Email must be a string with a valid email format.
3. Password must be a string.
4. Email is trimmed and converted to lowercase.
5. The supplied password is compared with the stored password hash.
6. Invalid email or password returns an authentication error.
7. JWT secret must be configured before token generation.
Success response
200 OK
{
  "message": "Login successful",
  "token": "JWT_TOKEN",
  "user": {
    "user_id": 1,
    "name": "Ali Khan",
    "email": "ali@example.com"
  }
}


The token contains user_id and email and expires after one day.

Error status codes
Status	Condition	Response field
400	Missing email or password	error
400	Invalid email format	error
400	Password is not a string	error
401	Invalid email or password	error
500	Internal server error or missing JWT secret during login	error

Illustrative request example (not a test result):
POST /api/auth/login
Content-Type: application/json


{
  "email": "ali@example.com",
  "password": "secure123"
}


Source: backend/routes/authRoutes.js, backend/controllers/authController.js
3. Wellness API
The Wellness API manages four types of records:
1. Sleep records
2. Water records
3. Activity records
4. Exercise records
All wellness endpoints require JWT authentication.
3.1 Sleep Records
Add Sleep Record

POST
 /wellness/sleep
Property	Details
HTTP method	POST
Exact path	/api/wellness/sleep
Authentication	Required
Query parameters	None

Request body fields
Field	Type	Required
sleep_date	String	Yes
sleep_time	String	Yes
wake_time	String	Yes
hours_slept	Number	Yes

Validation rules
- Date must follow YYYY-MM-DD.
- Sleep and wake times must follow HH:MM in 24-hour format.
- hours_slept must be a finite number.
- Sleep hours must be greater than 0 and no more than 24.
- All fields are mandatory.
Success response
201 Created
{
  "success": true,
  "message": "Sleep record added successfully.",
  "sleep_id": 1
}


Error status codes: 400 invalid or missing fields; 401 missing or invalid authentication token; 409 database constraint conflict; 500 internal server error.

Illustrative request example (not a test result):
POST /api/wellness/sleep
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json


{
  "sleep_date": "2026-12-01",
  "sleep_time": "23:00",
  "wake_time": "07:00",
  "hours_slept": 8
}


Get Sleep Records

GET
 /wellness/sleep
Property	Details
HTTP method	GET
Exact path	/api/wellness/sleep
Authentication	Required
Query parameters	None
Request body	None

Success response
200 OK
{
  "records": []
}


The records array contains database records belonging to the authenticated user, ordered by sleep date in descending order.

Error status codes: 401, 500.

Source: backend/routes/wellnessRoutes.js, backend/controllers/wellnessController.js
3.2 Water Records
Add Water Record

POST
 /wellness/water
Property	Details
HTTP method	POST
Exact path	/api/wellness/water
Authentication	Required
Query parameters	None

Request body fields
Field	Type	Required
record_date	String	Yes
amount_ml	Integer	Yes

Validation rules
- record_date must follow YYYY-MM-DD.
- amount_ml must be an integer.
- Water amount must be greater than zero.
- Both fields are mandatory.
Success response
201 Created
{
  "success": true,
  "message": "Water record added successfully.",
  "water_id": 1
}


Error status codes: 400, 401, 409, 500.

Illustrative request example (not a test result):
POST /api/wellness/water
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json


{
  "record_date": "2026-12-01",
  "amount_ml": 500
}


Get Water Records

GET
 /wellness/water
Property	Details
HTTP method	GET
Exact path	/api/wellness/water
Authentication	Required
Query parameters	None
Request body	None

Success response
200 OK
{
  "records": []
}


The records are filtered by authenticated user and ordered by record_date descending.

Error status codes: 401, 500.

Source: backend/routes/wellnessRoutes.js, backend/controllers/wellnessController.js
3.3 Activity Records
Add Activity Record

POST
 /wellness/activity
Property	Details
HTTP method	POST
Exact path	/api/wellness/activity
Authentication	Required
Query parameters	None

Request body fields
Field	Type	Required
activity_date	String	Yes
activity_type	String	Yes
steps	Integer	Yes
duration_minutes	Integer	Yes

Validation rules
- Date must follow YYYY-MM-DD.
- Activity type must be a non-empty string.
- Steps must be an integer greater than or equal to zero.
- Duration must be a positive integer.
- All fields are mandatory.
Success response
201 Created
{
  "success": true,
  "message": "Activity record added successfully.",
  "activity_id": 1
}


Error status codes: 400, 401, 409, 500.

Illustrative request example (not a test result):
POST /api/wellness/activity
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json


{
  "activity_date": "2026-12-01",
  "activity_type": "Walking",
  "steps": 5000,
  "duration_minutes": 45
}


Get Activity Records

GET
 /wellness/activity
Property	Details
HTTP method	GET
Exact path	/api/wellness/activity
Authentication	Required
Query parameters	None
Request body	None

Success response
200 OK
{
  "records": []
}


The records belong to the authenticated user and are ordered by activity_date descending.

Error status codes: 401, 500.

Source: backend/routes/wellnessRoutes.js, backend/controllers/wellnessController.js
3.4 Exercise Records
Add Exercise Record

POST
 /wellness/exercise
Property	Details
HTTP method	POST
Exact path	/api/wellness/exercise
Authentication	Required
Query parameters	None

Request body fields
Field	Type	Required
exercise_date	String	Yes
exercise_type	String	Yes
duration_minutes	Integer	Yes
calories_burned	Number	Yes

Validation rules
- Date must follow YYYY-MM-DD.
- Exercise type must be a non-empty string.
- Duration must be a positive integer.
- Calories burned must be a finite number.
- Calories burned must be greater than or equal to zero.
- All fields are mandatory.
Success response
201 Created
{
  "success": true,
  "message": "Exercise record added successfully.",
  "exercise_id": 1
}


Error status codes: 400, 401, 409, 500.

Illustrative request example (not a test result):
POST /api/wellness/exercise
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json


{
  "exercise_date": "2026-12-01",
  "exercise_type": "Running",
  "duration_minutes": 30,
  "calories_burned": 250
}


Get Exercise Records

GET
 /wellness/exercise
Property	Details
HTTP method	GET
Exact path	/api/wellness/exercise
Authentication	Required
Query parameters	None
Request body	None

Success response
200 OK
{
  "records": []
}


The records belong to the authenticated user and are ordered by exercise_date descending.

Error status codes: 401, 500.

Source: backend/routes/wellnessRoutes.js, backend/controllers/wellnessController.js
Wellness API summary
Method	Endpoint	Purpose
POST	/api/wellness/sleep	Add sleep record
GET	/api/wellness/sleep	Retrieve sleep records
POST	/api/wellness/water	Add water record
GET	/api/wellness/water	Retrieve water records
POST	/api/wellness/activity	Add activity record
GET	/api/wellness/activity	Retrieve activity records
POST	/api/wellness/exercise	Add exercise record
GET	/api/wellness/exercise	Retrieve exercise records

4. Goals API
The Goals API allows authenticated users to create, retrieve, update the status of, and delete their personal wellness goals.
4.1 Create Goal
POST
 /goals
Property	Details
HTTP method	POST
Exact path	/api/goals
Authentication	Required
Query parameters	None

Request body fields
Field	Type	Required
goal_type	String	Yes
target_value	Number or numeric value	Yes
start_date	String	Yes
end_date	String	Yes

Validation rules
- Goal type must be one of Sleep, Water, Activity, or Exercise.
- Target value must be numeric and greater than zero.
- Both dates must be valid and follow YYYY-MM-DD.
- End date cannot be earlier than start date.
- The authenticated user's ID is taken from the JWT, not from the request body.
Success response
201 Created
{
  "success": true,
  "message": "Goal created successfully.",
  "goal_id": 1
}


Error status codes: 400, 401, 500.

Illustrative request example (not a test result):
POST /api/goals
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json


{
  "goal_type": "Water",
  "target_value": 2000,
  "start_date": "2026-12-01",
  "end_date": "2026-12-31"
}


4.2 Get Goals
GET
 /goals
Property	Details
HTTP method	GET
Exact path	/api/goals
Authentication	Required
Query parameters	None
Request body	None

Success response
200 OK
{
  "success": true,
  "goals": []
}


The goals array contains records for the authenticated user, ordered by created_at descending and then goal_id descending.

The exact fields within each goal record should be copied from the database schema or verified through an API test.

Error status codes: 401, 500.
4.3 Update Goal Status
PUT
 /goals/:id/status
Property	Details
HTTP method	PUT
Exact path	/api/goals/:id/status
Authentication	Required
Path parameter	id
Query parameters	None

Path parameter

- id: Goal ID; must be a positive integer.

Request body fields
Field	Type	Required
status	String	Yes

Allowed status values
- Active
- Completed
- Cancelled
Validation rules
1. Goal ID must be a positive integer.
2. Status must match one of the three allowed values.
3. The goal must belong to the authenticated user.
4. A goal belonging to another user or a nonexistent goal is not updated.
Success response
200 OK
{
  "success": true,
  "message": "Goal status updated successfully."
}


Error status codes: 400 invalid goal ID or status; 401 authentication failure; 404 goal not found; 500 internal server error.

Illustrative request example (not a test result):
PUT /api/goals/1/status
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json


{
  "status": "Completed"
}


4.4 Delete Goal
DELETE
 /goals/:id
Property	Details
HTTP method	DELETE
Exact path	/api/goals/:id
Authentication	Required
Path parameter	id
Query parameters	None
Request body	None

Validation rules
- Goal ID must be a positive integer.
- Only a goal belonging to the authenticated user can be deleted.
- If no matching goal exists, the API returns 404.
Success response
200 OK
{
  "success": true,
  "message": "Goal deleted successfully."
}


Error status codes: 400, 401, 404, 500.

Source: backend/routes/goalsRoutes.js, backend/controllers/goalsController.js
5. Dashboard API
The Dashboard API provides a daily wellness summary for the authenticated user.
5.1 Get Dashboard Summary
GET
 /dashboard
Property	Details
HTTP method	GET
Exact path	/api/dashboard
Authentication	Required
Query parameter	date (optional)
Request body	None

Query parameters
Parameter	Type	Required	Description
date	String	No	Date for which dashboard information is requested

The date must follow YYYY-MM-DD. If no date is provided, the controller uses the current UTC date.

Success response
200 OK
{
  "success": true,
  "date": "2026-12-01",
  "summary": {
    "total_sleep_hours": 8,
    "total_water_ml": 2000,
    "total_steps": 5000,
    "total_exercise_min": 30,
    "total_calories": 250
  }
}


The summary contains calculated totals from the user's sleep, water, activity, and exercise records for the selected date.

The numbers above are illustrative only, not actual database or test results.

Error status codes
Status	Condition	Response shape
400	Invalid date	{ "success": false, "message": "..." }
401	Missing or invalid token	{ "error": "..." }
500	Internal server error	{ "success": false, "message": "..." }

Illustrative request example (not a test result):
GET /api/dashboard?date=2026-12-01
Authorization: Bearer YOUR_JWT_TOKEN


Source: backend/routes/dashboardRoutes.js, backend/controllers/dashboardController.js
6. AI Summary API
The AI Summary API provides functionality to generate, save, and retrieve daily wellness summaries.

All endpoints require authentication.

Implementation clarification: The controller generates summary text using predefined conditions and wellness thresholds. The source code does not show an external AI model API integration.
6.1 Generate Daily Summary
POST
 /ai/generate
Property	Details
HTTP method	POST
Exact path	/api/ai/generate
Authentication	Required
Query parameter	date (optional)
Request body	None

Query parameters
Parameter	Type	Required	Description
date	String	No	Date for generating the wellness summary

The date must be a valid calendar date in YYYY-MM-DD format.

If no date is supplied, the controller uses the current UTC date.

Processing logic

The controller retrieves the following information for the selected date:
- Total sleep hours.
- Total water consumption.
- Total steps.
- Total exercise minutes.
It then generates summary text using these thresholds:
Category	Condition in source code
Sleep	Below 7 hours
Water	Below 2000 ml
Steps	Below 5000
Exercise	Below 30 minutes

The generated summary is saved in the AI_Summaries table.

If a summary already exists for that user and date, its text is updated. Otherwise, a new summary is created.

Success response
200 OK
{
  "date": "2026-12-01",
  "summary_text": "Generated daily wellness summary text.",
  "action": "created"
}


The action field can be:
- created
- updated
The summary text above is illustrative and is not a verified generated result.

Error status codes
Status	Condition	Response shape
400	Invalid date	success, message
401	Authentication failure	error
500	Internal server error	success, message

Illustrative request example (not a test result):
POST /api/ai/generate?date=2026-12-01
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json


No request body is read by this controller.
6.2 Get Summary for Selected Date
GET
 /ai/summary
Property	Details
HTTP method	GET
Exact path	/api/ai/summary
Authentication	Required
Query parameter	date (optional)
Request body	None

Query parameters
Parameter	Type	Required	Description
date	String	No	Date of the requested summary

The date must follow YYYY-MM-DD and represent a valid calendar date.

If omitted, the current UTC date is used.

Success response
200 OK
{
  "summary": {
    "...": "Database record returned by SELECT *"
  }
}


The summary property contains the complete database row returned by the SQL query.

Its exact field structure should be copied from backend/database/tables/table_07.sql or verified with an API test rather than assuming additional fields.

Error status codes
Status	Condition	Response shape
400	Invalid date	success, message
401	Authentication failure	error
404	No summary exists for selected date	{ "error": "No summary for this date" }
500	Internal server error	success, message

6.3 Get Latest 30 Summaries
GET
 /ai/summaries
Property	Details
HTTP method	GET
Exact path	/api/ai/summaries
Authentication	Required
Query parameters	None
Request body	None

Processing logic
- Retrieves summaries belonging to the authenticated user.
- Sorts summaries by summary_date in descending order.
- Limits the result to 30 records.
Success response
200 OK
{
  "summaries": []
}


The summaries array contains database rows returned by SELECT *.

For the exact record fields, refer to the database schema or verify the endpoint through an API test.

Error status codes
Status	Condition	Response shape
401	Authentication failure	error
500	Internal server error	success, message

Source: backend/routes/aiRoutes.js, backend/controllers/aiController.js
7. Authentication Middleware
All protected API groups use the same authentication middleware.

Middleware file: backend/middleware/authMiddleware.js
Authentication process
1. The middleware reads the Authorization request header.
2. It checks whether the header begins with Bearer .
3. It extracts the token.
4. It verifies the token using process.env.JWT_SECRET.
5. It attaches the decoded token information to req.user.
6. If verification succeeds, the request proceeds to the controller.
Authentication errors
Missing token
401 Unauthorized
{
  "error": "No token provided"
}


Invalid or expired token
401 Unauthorized
{
  "error": "Invalid or expired token"
}


Route protection summary
Route group	Middleware applied
Authentication	No
Wellness	Yes
Goals	Yes
Dashboard	Yes
AI Summary	Yes

The route protection is applied using router.use(verifyToken) in the respective route files.
8. Additional API and Server Responses
The following routes are also registered in the backend but are not part of the five requested API groups.
8.1 API Welcome Route
GET
 /api/

Authentication: Not required.

Success status: 200 OK
{
  "message": "GenMind API v1"
}


Source: backend/routes/index.js
8.2 Server Health Check
GET
 /api/health

Authentication: Not required.

Success status: 200 OK
{
  "status": "ok",
  "message": "GenMind API running"
}


Source: backend/server.js
8.3 Unknown Route
If an endpoint is not registered, the server returns:
404 Not Found
{
  "success": false,
  "message": "API route not found."
}


Source: backend/server.js
9. Complete API Endpoint Summary
The following table lists all registered endpoints.
No.	Method	Endpoint	Authentication
1	POST	/api/auth/register	No
2	POST	/api/auth/login	No
3	POST	/api/wellness/sleep	Yes
4	GET	/api/wellness/sleep	Yes
5	POST	/api/wellness/water	Yes
6	GET	/api/wellness/water	Yes
7	POST	/api/wellness/activity	Yes
8	GET	/api/wellness/activity	Yes
9	POST	/api/wellness/exercise	Yes
10	GET	/api/wellness/exercise	Yes
11	POST	/api/goals	Yes
12	GET	/api/goals	Yes
13	PUT	/api/goals/:id/status	Yes
14	DELETE	/api/goals/:id	Yes
15	GET	/api/dashboard	Yes
16	POST	/api/ai/generate	Yes
17	GET	/api/ai/summary	Yes
18	GET	/api/ai/summaries	Yes

API inventory
18
Registered endpoints including auxiliary routes

16
Endpoints in the five requested groups

8
POST endpoints

1
PUT endpoint



10. Important Source-Code Observations
These points should be considered when using the API documentation:

1. Water database inconsistency: The water controller inserts into amount_ml, while the supplied water SQL definition uses water_amount_ml. Its foreign-key reference also uses User rather than Users. This may affect actual water endpoint execution.

2. Database constraint responses: Wellness controllers return 409 for SQLite constraint errors. The exact occurrence depends on the database constraints.

3. AI Summary naming: The /ai route group is named AI Summary, but the implementation uses predefined rules rather than an external AI model.

4. Response records: Wellness, Goals, and AI retrieval endpoints use database query results. Their full record structures should be checked against the SQL definitions.

5. No unimplemented CRUD operations documented: There are no registered wellness update or delete endpoints in the supplied route files. They have therefore not been included.

6. No invented error responses: Only explicitly returned controller and middleware status codes have been documented. The server also has a global error handler, but it should not be interpreted as a documented validation response for every endpoint.
11. Source Files Used for This API Reference
Source file	Documentation purpose
backend/server.js	Server setup, API prefix, health check and error handling
backend/routes/index.js	Main route mounting
backend/routes/authRoutes.js	Authentication endpoints
backend/routes/wellnessRoutes.js	Wellness endpoints
backend/routes/goalsRoutes.js	Goals endpoints
backend/routes/dashboardRoutes.js	Dashboard endpoint
backend/routes/aiRoutes.js	AI Summary endpoints
backend/controllers/authController.js	Registration and login logic
backend/controllers/wellnessController.js	Wellness validation and responses
backend/controllers/goalsController.js	Goal operations and validation
backend/controllers/dashboardController.js	Dashboard calculations
backend/controllers/aiController.js	Summary generation and retrieval
backend/middleware/authMiddleware.js	JWT verification


12. Conclusion
The GenMind – Health backend provides REST API endpoints for authentication, wellness tracking, personal goal management, dashboard information, and daily wellness summaries.

The API uses Express routing, controller-based request processing, SQLite database operations, and JWT authentication for protected endpoints.

This reference documents the implemented routes and their actual controller-level validation and response behavior. It does not claim that every endpoint has passed execution testing.

Verification status: Source-code inspection completed. Live API testing and end-to-end response verification have not been performed.