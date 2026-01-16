# Gemini Prompts for Xtrema Project Diagrams

## 1. USE CASE DIAGRAM PROMPT

```
Create a detailed use case diagram for the Xtrema waste management and recycling tracking system.

**Project Description:**
Xtrema is a full-stack waste management system with Django REST backend and HTML/CSS/JS frontend. It helps users track and schedule waste pickups while earning rewards points.

**Main Actors:**
1. User (Customer) - Initiates login, schedules pickups, views profile and points
2. Admin - Manages users, reviews pickup requests, generates reports
3. System - Processes pickups, calculates points, exports data

**Key Use Cases:**

**Authentication & User Management:**
- User Registration/Login (email/password in CSV)
- View User Profile
- Update User Information

**Waste Pickup Management:**
- Schedule Pickup Request (address, pincode, state, landmark)
- Input Waste Details (plastic, metal, glass, wood, trash in kg)
- View Pickup History
- Track Pickup Status

**Points System:**
- Earn Points (based on waste contribution, especially plastic)
- View Points Balance
- View Points History
- Redeem Points (optional)

**Data Management:**
- Generate Waste Analysis Report
- Export Pickup Data to CSV
- Export User Login Data to CSV
- View Statistics Dashboard

**System Functions:**
- Calculate Total Points (20 points per kg of plastic, weighted for other materials)
- Validate Input Data
- Store Data in SQLite Database
- Send Confirmation

**Include:**
- Relationships and associations between actors and use cases
- Include/extend relationships where applicable
- System boundary box
- Clear labeling of all components

Format the diagram using Mermaid syntax or ASCII art for easy implementation.
```

---

## 2. PROCESS FLOW DIAGRAM PROMPT

```
Create a comprehensive process flow diagram for the Xtrema waste management system covering the main business processes.

**Project Overview:**
Xtrema is a waste management and recycling tracking platform that enables users to schedule waste pickups and earn reward points. Built with Django REST Framework backend and responsive HTML/CSS/JS frontend.

**Main Processes to Include:**

**Process 1: User Authentication Flow**
- Start: User visits login page
- Input: Enter email and password
- Validation: Check if user exists in database
- Decision: User found?
  - Yes: Verify password
    - Match: Login successful, redirect to dashboard
    - No Match: Show error, retry
  - No: Create new user account (auto sign-up)
- Export login data to CSV
- End: User authenticated

**Process 2: Pickup Scheduling Flow**
- Start: User clicks "Schedule Pickup"
- Input: Enter address, pincode, state, landmark, pickup date
- Input: Enter waste quantities (plastic kg, metal kg, glass kg, wood kg, trash kg)
- System: Calculate total points based on waste types
- Validation: Verify all required fields
- Decision: Data valid?
  - Yes: Save to database
  - No: Show validation errors, allow correction
- Export pickup data to CSV
- Send confirmation to user
- End: Pickup scheduled

**Process 3: Points Calculation & Reward Flow**
- Start: Pickup request submitted
- System: Extract waste data (especially plastic quantity)
- Calculation: 
  - Base: 20 points per kg of plastic
  - Bonus: Additional points for other material types
  - Total: Sum all points
- Store total_points in PickupRequest record
- Update user's cumulative points
- Display points earned to user
- End: Points credited

**Process 4: Report Generation Flow**
- Start: User requests waste analysis report
- Retrieve: All pickup requests for the user
- Analyze: Aggregate waste data by type
- Calculate: Total kg by category, points earned
- Generate: Report with visualizations/stats
- Option: Export to CSV
- Display: Report to user
- End: Report generated

**Process 5: Data Export Flow**
- Start: Data export triggered (automatic on pickup/login)
- Process: Collect relevant data from database
- Transform: Convert to CSV format
- Store: Save CSV files (login_data.csv, pickup_data.csv)
- Verification: Confirm file creation
- End: Data exported

**Include:**
- Start/End terminals (oval shapes)
- Process steps (rectangular boxes)
- Decision points (diamond shapes)
- Data flow arrows
- Loop-back mechanisms for retries
- System actions vs user actions (distinguish)
- Data storage operations (database cylinder)
- CSV export operations

Format using Mermaid flowchart syntax or clear ASCII representation.
```

---

## 3. ARCHITECTURE & DATA FLOW DIAGRAM PROMPT

```
Create a system architecture and data flow diagram for the Xtrema waste management platform.

**System Components:**

**Frontend Layer (HTML/CSS/JS):**
- login.html - Authentication interface
- pickup.html - Pickup scheduling form
- points.html - Points display/dashboard
- profile.html - User profile management
- report.html - Waste analysis reports
- upload.html - Image upload functionality
- main.js - All frontend logic and API calls

**Backend Layer (Django REST Framework):**
- Django Server (http://127.0.0.1:8000)
- REST API Endpoints:
  - POST /api/login/ - User authentication
  - POST /api/pickup/ - Create pickup request
  - GET /api/pickups/ - Retrieve pickup history
  - GET /api/points/ - Get user points
- Views.py - Business logic
- Models.py - Database models (UserLogin, PickupRequest)
- Serializers.py - Data serialization

**Data Layer:**
- SQLite Database (db.sqlite3)
- CSV Files (login_data.csv, pickup_data.csv)
- Data Models:
  - UserLogin (email, password, created_at)
  - PickupRequest (address, pincode, state, landmark, waste_quantities, total_points, created_at)

**External/Supporting Services:**
- CORS Headers (Django CORS)
- CSV Export Utilities

**Data Flow:**

1. **Login Flow:**
   Frontend (login form) → main.js → API POST /api/login/ → Django views → UserLogin model → SQLite → CSV export → Response to frontend

2. **Pickup Scheduling Flow:**
   Frontend (pickup form) → main.js → API POST /api/pickup/ → Django views → Points calculation → PickupRequest model → SQLite → CSV export → Response to frontend

3. **Data Retrieval Flow:**
   Frontend (dashboard) → main.js → API GET requests → Django views → SQLite query → Serializers → JSON response → Frontend display

**Include:**
- Clear separation of layers (Frontend, Backend API, Database)
- Bidirectional data flow arrows
- API endpoints labeled on connections
- Data model representations
- CSV export mechanisms
- CORS configuration
- Real-time data updates

Use Mermaid graph or architecture diagram syntax.
```

---

## 4. SYSTEM SEQUENCE DIAGRAM PROMPT

```
Create a sequence diagram for the Xtrema system showing interaction between components during critical operations.

**Scenario 1: Complete User Registration and First Pickup**

Actors/Components:
- User (Frontend)
- main.js (Client Logic)
- Django API
- UserLogin Model/DB
- PickupRequest Model/DB
- CSV Export Utility

**Sequence:**

1. User opens login.html
2. User enters email and password, clicks "Login"
3. main.js validates input locally
4. main.js sends POST request to /api/login/ with credentials
5. Django API receives request
6. Django views check if user exists in UserLogin table
   - User doesn't exist → Create new UserLogin record
   - User exists → Verify password
7. SQLite database stores UserLogin record
8. CSV Export Utility exports login_data.csv
9. API returns success response with user_id
10. main.js receives response, stores user_id in session
11. Frontend redirects to pickup.html
12. User fills pickup form (address, waste quantities, date)
13. main.js calculates preview points
14. User submits pickup form
15. main.js sends POST request to /api/pickup/ with all data
16. Django API receives pickup request
17. Django views calculate total_points based on waste types
18. SQLite stores PickupRequest record with total_points
19. CSV Export Utility exports pickup_data.csv
20. API returns success response with points earned
21. main.js displays confirmation with points earned
22. Frontend redirects to points.html showing updated balance

**Scenario 2: User Retrieves Pickup History**

1. User navigates to report.html
2. main.js sends GET request to /api/pickups/ (authenticated)
3. Django API queries PickupRequest records for user
4. SQLite returns matching records
5. Serializers convert to JSON format
6. API returns pickup history with statistics
7. main.js processes response
8. Frontend displays interactive report with charts
9. User can export report to CSV (optional)

**Include:**
- Lifelines for each actor/component
- Synchronous (solid arrow) and asynchronous calls
- Return messages
- Activation boxes
- Database operations
- Loop and alt conditions
- Notes for important operations

Use Mermaid sequence diagram or standard UML sequence notation.
```

---

## 5. QUICK SUMMARY - ALL DIAGRAMS TO GENERATE

| Diagram Type | Purpose | Key Components |
|---|---|---|
| **Use Case Diagram** | Shows what actors can do in the system | Users, Admin, 8 major use cases, system boundary |
| **Process Flow Diagram** | Illustrates step-by-step processes | 5 main flows (auth, pickup, points, report, export) |
| **Architecture Diagram** | Shows system structure and data flow | Frontend layer, Backend API, Database layer, integrations |
| **Sequence Diagram** | Shows component interactions over time | User, Frontend, API, Database, CSV utilities |

---

## 6. VISUAL PROCESS FLOW DIAGRAM PROMPT (Icon-Based Design)

```
Create a visually appealing, modern process flow diagram for the Xtrema waste management system with a design style similar to professional infographics.

**Style Requirements:**
- Horizontal left-to-right flow with 5-6 main steps
- Include icons/emoji for each step
- Step numbers (1, 2, 3, etc.) at the top
- Clear step titles in bold
- Brief description text under each step
- Connecting arrows or lines between steps
- Color-coded sections or background
- Professional tagline or motto at the bottom

**Project Overview:**
Xtrema is a seamless, end-to-end web ecosystem that transforms household waste into digital currency (reward points).

**5-Step Process Flow:**

**Step 1: SCAN & UPLOAD**
- Icon: 📸 (Camera/Document)
- Description: User uploads a photo of waste via web app or scans waste details
- Technical: User submits waste data through frontend form

**Step 2: AI ANALYZE**
- Icon: 🤖 (Robot/AI)
- Description: Cloud-based AI/system identifies waste materials and categorizes them
- Technical: System analyzes input (plastic, metal, glass, wood, trash types)

**Step 3: BOOK PICKUP**
- Icon: 📅 (Calendar/Schedule)
- Description: Schedule collection request via simple web form with address & date
- Technical: User enters address, pincode, state, landmark, and pickup date

**Step 4: VERIFY & COLLECT**
- Icon: 🚛 (Truck/Collection)
- Description: Agent confirms weight & type at pickup location, collects waste
- Technical: System verifies quantities submitted vs. collected (weight validation)

**Step 5: EARN & WITHDRAW**
- Icon: 💰 (Money/Coins)
- Description: Points credited instantly to user account. Cash out via Google Pay or wallet
- Technical: System calculates points (20 pts/kg plastic + bonuses), stores in database, enables withdrawal

**Tagline/Motto:**
"A seamless, end-to-end web ecosystem that transforms household waste into digital currency."

**Additional Design Elements:**
- Use consistent color scheme (teal/green recommended for eco-theme)
- Make step boxes rounded/hexagonal/chevron-shaped
- Add subtle icons or illustrations for each step
- Show progression with arrow indicators
- Keep text concise and scannable
- Professional fonts and spacing
- Optional: Add small statistics or callout boxes

**Output Formats You Can Create:**
1. SVG/HTML with CSS styling for web embedding
2. Markdown with Unicode box drawing and emoji
3. ASCII art with colored sections
4. Mermaid diagram with custom styling
5. Detailed HTML/CSS code ready to use in a website
6. Description for tools like Figma, Canva, or Draw.io

**Technical Context:**
- Backend: Django REST Framework with API endpoints
- Frontend: HTML/CSS/JS with responsive design
- Database: SQLite storing user and pickup data
- Automation: Automatic CSV export after each step
- Points: Calculated based on waste type and quantity

Please create a clean, professional visual diagram that could be used in project documentation, presentations, or a company website.
```

---

## How to Use These Prompts

1. Copy the desired prompt from above
2. Paste into Gemini (Google's AI chat)
3. Ask Gemini to: "Generate the diagram code" or "Create a Mermaid diagram"
4. Gemini will provide Mermaid or ASCII diagram code
5. Use Mermaid Live Editor (https://mermaid.live) to visualize or render in your documentation

## Expected Outputs

- **Mermaid Format**: Can be embedded directly in README.md, Markdown files, or Mermaid Live Editor
- **ASCII Art**: Can be directly pasted into documentation or GitHub
- **UML Format**: Can be imported into tools like Lucidchart, Draw.io, or PlantUML

## Notes for Gemini

- The system uses SQLite for persistence
- Email/password stored (in production, implement proper password hashing)
- Automatic CSV export on each login and pickup
- Points system: Base 20 points per kg of plastic, weighted for other materials
- Frontend and backend are separated with REST API communication via HTTP
- CORS enabled for cross-origin requests
