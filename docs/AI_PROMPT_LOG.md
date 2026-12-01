Prompt 1 – Generate the README
Using only the verified findings from the GenMind – Health source code, write a professional README. 
Include project title, overview, problem addressed, objectives, target users, features, technology stack, folder structure, 
database overview, authentication overview, configuration notes, how to run the project, known limitations and future improvements. 
Use simple formal English. Do not invent features, deployment links, credentials, screenshots or test results. 
Clearly distinguish implemented functionality from proposed future improvements. 
For every technical statement, identify the source file that supports it.


Prompt 2 – Generate the API Documentation
Act as an API documentation specialist. Inspect the Express route files, route mounting file, controllers and authentication middleware 
in the supplied GenMind – Health backend. Create an API reference grouped by Authentication, Wellness, Goals, Dashboard and AI Summary. 
For each endpoint provide HTTP method, exact path, whether authentication is required, query parameters, request body fields, 
validation rules, success response shape and error status codes. Use only details supported by the code. 
Do not invent endpoints, fields, response examples or status codes. If a response shape is complex or uncertain, say that it should be copied 
from the controller or verified with an API test. Include one clearly labelled illustrative request example for each POST/PUT endpoint.

Prompt 3 – Generate the User Manual
Write a beginner-friendly user manual for the GenMind – Health web application. Use the actual frontend page names and implemented user flows. 
Explain how to open the app, register, log in, view the dashboard, add sleep, water, activity and exercise records, manage goals, view progress, 
generate a daily summary and log out only where the interface supports the action. Use numbered steps and simple English. 
Do not invent buttons, labels or screen behaviour. Insert [ADD YOUR SCREENSHOT HERE] placeholders wherever a screenshot from the running application is needed. 
If a workflow cannot be confirmed from the supplied frontend code, label it “Verify in the running application.”

 Prompt 4 – Generate the Installation Guide
Create a step-by-step installation guide for my GenMind Health project using its actual frontend, backend, database, and configuration requirements.
