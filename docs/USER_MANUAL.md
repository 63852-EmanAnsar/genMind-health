# GenMind – Health
# User Manual

## 1. Introduction

GenMind – Health is a web-based health and wellness tracking application. It allows users to record their daily wellness activities, manage personal goals, view dashboard information, and review daily wellness summaries.

This user manual explains how to use the application step by step. It is written for beginners who are using GenMind – Health for the first time.

## 2. Opening the Application

Before using GenMind – Health, make sure the frontend and backend have been started.

### Steps to Open the Application

1. Open the GenMind – Health project folder in Visual Studio Code.
2. Open a terminal and navigate to the `backend` folder.
3. Install backend dependencies if they have not already been installed:

   ```bash
   npm install
   ```

4. Start the backend:

   ```bash
   npm run dev
   ```

5. Open another terminal.
6. Navigate to the `frontend` folder.
7. Install frontend dependencies:

   ```bash
   npm install
   ```

8. Start the frontend:

   ```bash
   npm run dev
   ```

9. Wait for the Vite development server to display its local address.
10. Open that address in your web browser.

The application opens on the Login page.

**Screenshot 1: Application Login Page**

[ADD YOUR SCREENSHOT HERE]

## 3. User Registration

New users must create an account before accessing the application's main features.

### Steps to Create an Account

1. Open the Login page.
2. Click the **Register** link below the login form.
3. The application opens the Registration page.
4. The page displays the heading **Create Your Account**.
5. Enter your information in the following fields:

   - Full Name: Enter your full name.
   - Email Address: Enter your email address.
   - Password: Create a password containing at least six characters.
   - Age: Enter your age between 1 and 120.
   - Gender: Select Male, Female, or Other.

6. Review the entered information.
7. Click **Create Account**.
8. If registration is successful, the application displays:

   "Registered! Please login."

9. The application redirects you to the Login page after a short delay.
10. Use your registered email and password to log in.

If the email address is already registered or the information is invalid, an error message is displayed.

**Screenshot 2: Registration Page**

[ADD YOUR SCREENSHOT HERE]

## 4. User Login

Registered users can access their accounts through the Login page.

### Steps to Log In

1. Open the GenMind – Health application.
2. The **Welcome Back** heading appears on the Login page.
3. Enter your registered email address in the **Email Address** field.
4. Enter your password in the **Password** field.
5. Click the **Login** button.
6. If the login information is correct, the application saves the authentication token and user information in browser local storage.
7. The application redirects you to the Dashboard page.

If the login information is incorrect, an error message appears.

**Screenshot 3: Login Page**

[ADD YOUR SCREENSHOT HERE]

## 5. Dashboard

The Dashboard page provides an overview of the user's daily wellness information.

After successful login, the application opens the Dashboard page.

### Information Available on the Dashboard

The Dashboard displays the following information:

- **Daily Steps:** Displays the total number of steps.
- **Calories Burned:** Displays calories burned through exercise.
- **Sleep:** Displays total sleep hours.
- **Activity Overview (Weekly):** Displays a weekly activity chart.
- **Water Intake:** Displays recorded water consumption.
- **Hydration Goal:** Displays water intake progress in glasses.

The Dashboard also includes a profile menu and a Notifications section.

### Steps to View the Dashboard

1. Log in to your GenMind – Health account.
2. The Dashboard page opens automatically.
3. Review the Daily Steps card.
4. Check the Calories Burned card.
5. Review your Sleep information.
6. Scroll down to view the Activity Overview (Weekly) chart.
7. Review the Water Intake section.
8. Check the Hydration Goal section.

The dashboard retrieves daily summary information through the backend.

**Screenshot 4: Dashboard Page**

[ADD YOUR SCREENSHOT HERE]

**Note:** The Dashboard also contains a profile menu and Notifications interface. The notification panel displays a welcome message and a notice indicating that there are no new notifications.

## 6. Track Wellness

The **Track Wellness** page allows users to enter information about four wellness categories:

1. Sleep
2. Water
3. Activity
4. Exercise

To access this page:

1. Open the main navigation menu.
2. Click **Track Wellness**.
3. The application displays the **Track Your Wellness** page.
4. Select the required category using its tab.
5. Enter the requested information.
6. Click **Save Record** to submit the information.

### 6.1 Add Sleep Record

Sleep tracking allows users to record their sleeping schedule and total sleep hours.

**Steps to Add Sleep Information**

1. Open the **Track Wellness** page.
2. Select the **Sleep** tab.
3. Enter the Sleep Date.
4. Enter your Bedtime.
5. Enter your Wake-up Time.
6. Enter the total number of Hours Slept.
7. Review the entered information.
8. Click **Save Record**.
9. If the request succeeds, the application displays a success message:

   "Your wellness record has been saved successfully!"

10. The form returns to its initial values after successful submission.

**Fields Available**

| Field | Description |
|---|---|
| Sleep Date | Date of sleep record |
| Bedtime | Time you went to sleep |
| Wake-up Time | Time you woke up |
| Hours Slept | Total sleeping hours |

**Screenshot 5: Sleep Tracking Form**

[ADD YOUR SCREENSHOT HERE]

### 6.2 Add Water Record

Water tracking allows users to record their daily water consumption.

**Steps to Add Water Information**

1. Open the **Track Wellness** page.
2. Select the **Water** tab.
3. Enter the Record Date.
4. Enter the amount of water consumed in the **Water Amount (ml)** field.
5. Review the entered information.
6. Click **Save Record**.
7. If the request succeeds, a success message appears.
8. The form returns to its initial values.

**Fields Available**

| Field | Description |
|---|---|
| Record Date | Date of water consumption |
| Water Amount (ml) | Amount of water consumed in millilitres |

**Screenshot 6: Water Tracking Form**

[ADD YOUR SCREENSHOT HERE]

**Important:** The frontend submits the water information using the `amount_ml` field. The supplied database SQL file has a column-name inconsistency. Verify in the running application that the record is saved successfully.

### 6.3 Add Activity Record

Activity tracking allows users to record their daily physical activity.

**Steps to Add Activity Information**

1. Open the **Track Wellness** page.
2. Select the **Activity** tab.
3. Enter the Activity Date.
4. Enter the Activity Type, such as Walking.
5. Enter the number of Steps.
6. Enter the Duration (minutes).
7. Review the information.
8. Click **Save Record**.
9. Check the success or error message displayed by the application.
10. After successful submission, the form returns to its initial values.

**Fields Available**

| Field | Description |
|---|---|
| Activity Date | Date of physical activity |
| Activity Type | Type of activity |
| Steps | Number of steps |
| Duration (minutes) | Time spent on the activity |

**Screenshot 7: Activity Tracking Form**

[ADD YOUR SCREENSHOT HERE]

### 6.4 Add Exercise Record

Exercise tracking allows users to record their exercise activities.

**Steps to Add Exercise Information**

1. Open the **Track Wellness** page.
2. Select the **Exercise** tab.
3. Enter the Exercise Date.
4. Enter the Exercise Type, such as Running.
5. Enter the Duration (minutes).
6. Enter the Calories Burned.
7. Review the entered information.
8. Click **Save Record**.
9. If the request succeeds, a success message appears.
10. The form returns to its initial values.

**Fields Available**

| Field | Description |
|---|---|
| Exercise Date | Date of exercise |
| Exercise Type | Type of exercise |
| Duration (minutes) | Time spent exercising |
| Calories Burned | Estimated calories burned |

**Screenshot 8: Exercise Tracking Form**

[ADD YOUR SCREENSHOT HERE]

## 7. My Goals

The **My Goals** page allows users to create personal wellness targets and manage their goal statuses.

### 7.1 Open My Goals

1. Open the main navigation menu.
2. Click **My Goals**.
3. The application opens the My Goals page.
4. Review the Active Goals, Completed Goals, and Cancelled Goals counters.
5. Review the Your Goals section to see saved goals.

**Screenshot 9: My Goals Page**

[ADD YOUR SCREENSHOT HERE]

### 7.2 Create a New Goal

1. Open the **My Goals** page.
2. Click **Add Goal**.
3. The **Create a New Goal** form appears.
4. Select a value from the Goal Type dropdown.
5. Enter the target in the **Target Value** field.
6. Select the **Start Date**.
7. Select the **End Date**.
8. Review all the information.
9. Click **Save Goal**.
10. If the request succeeds, the application displays:

    "Goal created successfully!"

11. The goal form closes.
12. The goals list refreshes to retrieve the updated information.

**Fields Available**

| Field | Description |
|---|---|
| Goal Type | Type of wellness target |
| Target Value | Desired target amount |
| Start Date | Starting date of the goal |
| End Date | Ending date of the goal |

**Goal Type options displayed in the frontend:**

- Water
- Sleep
- Steps
- Exercise

**Screenshot 10: Create a New Goal Form**

[ADD YOUR SCREENSHOT HERE]

**Important:** The frontend displays Steps as a goal option, but the backend accepts Activity instead. Verify in the running application before relying on the Steps goal option.

### 7.3 View Existing Goals

1. Open the **My Goals** page.
2. Scroll to the **Your Goals** section.
3. Review the available goals.
4. Each goal displays its type, target value, dates, and status where the corresponding data is available.
5. Review the Active Goals, Completed Goals, and Cancelled Goals counters.

If no goals exist, the application displays:

"No goals yet"

**Screenshot 11: Your Goals Section**

[ADD YOUR SCREENSHOT HERE]

### 7.4 Mark a Goal as Completed

1. Open the **My Goals** page.
2. Find the goal you want to complete.
3. Locate its **Complete** action, available for active goals.
4. Click **Complete**.
5. The application sends a status update request.
6. If successful, the message appears:

   "Goal marked as completed!"

7. The goals list refreshes.

**Screenshot 12: Completing a Goal**

[ADD YOUR SCREENSHOT HERE]

### 7.5 Cancel a Goal

1. Open the **My Goals** page.
2. Find the active goal you want to cancel.
3. Click its **Cancel** action.
4. The application updates the goal status.
5. If successful, the following message appears:

   "Goal cancelled successfully!"

6. The goals list refreshes.

**Screenshot 13: Cancelling a Goal**

[ADD YOUR SCREENSHOT HERE]

### 7.6 Delete a Goal

1. Open the **My Goals** page.
2. Find the goal you want to remove.
3. Click **Delete**.
4. A confirmation message appears:

   "Are you sure you want to delete this goal?"

5. Confirm the deletion in the browser dialog.
6. If successful, the application displays:

   "Goal deleted successfully!"

7. The goals list refreshes.

If you cancel the confirmation dialog, the goal is not deleted.

**Screenshot 14: Delete Goal Confirmation**

[ADD YOUR SCREENSHOT HERE]

## 8. Progress

The **Progress** page allows users to review their wellness summaries and view a seven-day steps chart.

### Steps to Open Progress

1. Open the main navigation menu.
2. Click **Progress**.
3. The application opens the Progress page.
4. Review the Today's AI Wellness Summary section.
5. Scroll down to view the 7-Day Progress chart.
6. Scroll further to view Previous Summaries.

**Screenshot 15: Progress Page**

[ADD YOUR SCREENSHOT HERE]

### 8.1 View Today's Wellness Summary

1. Open the **Progress** page.
2. Locate **Today's AI Wellness Summary**.
3. Review the date displayed below the heading.
4. If a summary is available, its text appears in the summary section.
5. If no summary is available, the application displays:

   "No AI wellness summary is available for today."

6. When no summary is available, the **Generate AI Summary** button is displayed.

**Screenshot 16: Today's AI Wellness Summary**

[ADD YOUR SCREENSHOT HERE]

### 8.2 Generate a Daily Summary

The application provides a Generate AI Summary action when today's summary is not available.

**Steps to Generate a Summary**

1. Open the **Progress** page.
2. Locate the **Today's AI Wellness Summary** section.
3. Check whether a summary already exists.
4. If no summary exists, click **Generate AI Summary**.
5. Wait while the application processes the request.
6. During processing, the button displays **Generating...**.
7. After successful generation, the application displays:

   "Today's wellness summary was generated successfully."

8. The Progress page reloads its summary information.
9. Review the generated summary if it is successfully retrieved.

The backend generates the summary using recorded wellness information and predefined conditions.

**Screenshot 17: Generate AI Summary Button**

[ADD YOUR SCREENSHOT HERE]

**Screenshot 18: Generated Daily Summary**

[ADD YOUR SCREENSHOT HERE]

**Important:** The Generate AI Summary button is displayed only when today's summary is unavailable. If a summary already exists, the frontend does not display this button. The source code does not provide a separate regenerate button.

### 8.3 View Seven-Day Progress

1. Open the **Progress** page.
2. Scroll to the **7-Day Progress** section.
3. Review the line chart.
4. The chart displays daily steps information for seven days.
5. Review the chart labels and displayed values.

**Screenshot 19: Seven-Day Progress Chart**

[ADD YOUR SCREENSHOT HERE]

**Note:** The chart reads steps information from saved summaries. The frontend and backend use different date field names in parts of this workflow. Verify in the running application that historical chart values appear correctly.

### 8.4 View Previous Summaries

1. Open the **Progress** page.
2. Scroll down to the **Previous Summaries** section.
3. Review the available saved summaries.
4. Each displayed entry includes a date, an AI Summary label, and summary text.
5. If no previous summaries are available, the application displays:

   "No previous summaries found."

**Screenshot 20: Previous Summaries Section**

[ADD YOUR SCREENSHOT HERE]

### 8.5 Refresh Progress

The Progress page includes a **Refresh** button.

1. Open the Progress page.
2. Click **Refresh**.
3. Wait while the application retrieves today's summary and previous summaries.
4. Review the updated information.

**Screenshot 21: Refresh Progress Button**

[ADD YOUR SCREENSHOT HERE]

## 9. Logout

Users can log out of their accounts using the Logout option.

### Steps to Log Out

1. Open any protected application page.
2. Locate the left navigation sidebar.
3. Scroll to the bottom of the sidebar.
4. Click **Logout**.
5. The application removes the authentication token and user information from browser local storage.
6. The application redirects you to the Login page.

The Dashboard also provides a profile menu containing another Logout action.

**Screenshot 22: Logout Option in Navigation Sidebar**

[ADD YOUR SCREENSHOT HERE]

**Screenshot 23: Login Page After Logout**

[ADD YOUR SCREENSHOT HERE]

## 10. Main Navigation Overview

The application provides four main navigation options.

| Navigation | Purpose |
|---|---|
| Dashboard | View daily wellness information |
| Track Wellness | Add sleep, water, activity, and exercise records |
| My Goals | Create and manage personal wellness goals |
| Progress | View daily summaries and seven-day progress |

The navigation is available through the sidebar in the shared application layout.

On smaller screens, the sidebar can be opened using the menu icon in the mobile header.

## 11. Important User Notes

1. Use the same registered email address when logging in.
2. Enter valid information in all required fields.
3. Check the entered dates and numeric values before saving.
4. Wait for the success or error message after submitting a form.
5. The application requires an active backend connection to save and retrieve information.
6. Some workflows may require verification because the supplied source code contains database and frontend/backend inconsistencies.
7. The daily wellness summary uses predefined rules and recorded information. It should not be treated as a medical diagnosis or professional medical advice.
8. Use the Logout option when you finish using the application.

## 12. Conclusion

GenMind – Health provides a simple interface for managing personal wellness activities.

Users can register, log in, review their dashboard, record sleep, water consumption, physical activity and exercise, manage personal goals, and view daily wellness summaries.

This manual explains the main user workflows using the implemented frontend pages and available interface actions.

