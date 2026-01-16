# Xtrema - Waste Management & Recycling Tracking System
## Detailed Changelog

---

## [Initial Release] - January 16, 2026

### 🎯 Project Overview
**Xtrema** is a comprehensive full-stack waste management and recycling tracking system that enables users to schedule waste pickups and earn reward points based on their waste contribution. The system consists of a Django REST Framework backend and a responsive HTML/CSS/JavaScript frontend.

---

## ✨ Features Implemented

### 1. **User Authentication System**
- ✅ User Login/Registration endpoint (`POST /api/login/`)
- ✅ Email-based authentication
- ✅ Auto sign-up on first login (no password hashing in initial version)
- ✅ User data persistence in SQLite database
- ✅ Automatic CSV export of login data (`login_data.csv`)
- **Model**: `UserLogin` - Stores email, password, and creation timestamp

### 2. **Waste Pickup Management**
- ✅ Schedule pickup endpoint (`POST /api/pickup/`)
- ✅ Pickup location details (address, pincode, state, landmark)
- ✅ Waste type classification:
  - Plastic (kg)
  - Metal (kg)
  - Glass (kg)
  - Wood (kg)
  - Trash (kg)
- ✅ Pickup date scheduling
- ✅ Data persistence in `PickupRequest` model
- **Model**: `PickupRequest` - Stores all pickup details with timestamps

### 3. **Reward Points System**
- ✅ Automatic points calculation based on waste contribution
- ✅ Primary scoring: **20 points per kg of plastic**
- ✅ Points stored with each pickup request
- ✅ Points display in frontend (`points.html`)
- ✅ Points accumulation across multiple pickups

### 4. **Data Export & Reporting**
- ✅ Automatic CSV export for login data
  - Columns: Email, Created At
  - File: `login_data.csv`
- ✅ Automatic CSV export for pickup data
  - Columns: Name, Phone, Address, Pincode, Pickup Date, Plastic, Metal, Glass, Wood, Trash, Points, Created At
  - File: `pickup_data.csv`
- ✅ CSV utilities module (`utils.py`) for export functionality
- ✅ Real-time data export triggered on API calls

### 5. **Frontend - User Interface**
- ✅ **Login Page** (`login.html`)
  - Email and password input fields
  - Form validation
  - Integration with backend `/api/login/` endpoint
  - Session management
  
- ✅ **Upload Page** (`upload.html`)
  - Image upload interface
  - File handling structure
  - Navigation to report generation
  
- ✅ **Report Page** (`report.html`)
  - Waste breakdown visualization
  - Statistical data display
  - Navigation to pickup scheduling
  
- ✅ **Pickup Scheduling Page** (`pickup.html`)
  - Address input (street, pincode, state, landmark)
  - Waste quantity inputs (all material types)
  - Pickup date picker
  - Form validation
  - Integration with backend `/api/pickup/` endpoint
  - Success confirmation modal
  
- ✅ **Points Display Page** (`points.html`)
  - Total points earned display
  - Points history tracking
  - Rewards summary
  
- ✅ **User Profile Page** (`profile.html`)
  - User information display
  - Account details
  - Pickup history overview
  
- ✅ **Test Page** (`test.html`)
  - Development testing interface
  - API endpoint testing

### 6. **Frontend - Styling & Assets**
- ✅ **Responsive CSS** (`css/style.css`)
  - Mobile-friendly design
  - Cross-browser compatibility
  - Professional color scheme
  - Form styling
  - Modal popup styling
  
- ✅ **JavaScript Functionality** (`js/main.js`)
  - Frontend logic and API integration
  - Form validation
  - DOM manipulation
  - Event handling
  - API request/response handling
  - Session management
  
- ✅ **Assets**
  - Logo and branding images
  - Static assets organization

### 7. **Backend API Framework**
- ✅ Django REST Framework setup
- ✅ CORS configuration (allows all origins for development)
- ✅ API endpoints:
  - `POST /api/login/` - User authentication and registration
  - `POST /api/pickup/` - Schedule waste pickup
- ✅ Serializers (`serializers.py`)
  - `UserLoginSerializer` - Validates user login data
  - `PickupSerializer` - Validates pickup request data
- ✅ URL routing (`urls.py`)
  - Proper endpoint configuration
  - API versioning structure
- ✅ Views (`views.py`)
  - Request/response handling
  - Business logic implementation
  - Error handling and validation

### 8. **Database Design**
- ✅ SQLite database implementation
- ✅ Data models:
  - **UserLogin**: Email, Password, Timestamp
  - **PickupRequest**: Location, Waste Details, Points, Timestamp
- ✅ Database migrations:
  - `0001_initial.py` - Initial migration
  - `0002_userlogin.py` - UserLogin model addition
  - `0003_*_remove_pickuprequest_name_*` - Schema refinement
- ✅ Automatic timestamp tracking (created_at)
- ✅ Data integrity and constraints

### 9. **Project Documentation**
- ✅ Comprehensive README.md
  - Project overview
  - Feature list
  - Installation instructions
  - API documentation with examples
  - User flow diagram
  - Setup instructions for frontend and backend
  
- ✅ Gemini Prompts documentation (`GEMINI_PROMPTS.md`)
  - Use case diagrams
  - Process flow diagrams
  - Sequence diagrams
  - Data flow diagrams
  - System architecture diagrams

---

## 📁 Project Structure

```
xtrema_project/
├── CHANGELOG.md                          # This file
├── GEMINI_PROMPTS.md                     # System design diagrams
├── xtrema_backend/
│   ├── manage.py                         # Django management script
│   ├── db.sqlite3                        # SQLite database
│   ├── README.md                         # Project documentation
│   ├── login_data.csv                    # Auto-generated login exports
│   ├── pickup_data.csv                   # Auto-generated pickup exports
│   │
│   ├── frontend/                         # Frontend HTML/CSS/JS
│   │   ├── login.html                    # User login/registration page
│   │   ├── upload.html                   # Waste image upload page
│   │   ├── report.html                   # Waste analysis report page
│   │   ├── pickup.html                   # Pickup scheduling page
│   │   ├── points.html                   # Points display page
│   │   ├── profile.html                  # User profile page
│   │   ├── test.html                     # Testing interface
│   │   ├── css/
│   │   │   └── style.css                 # Responsive stylesheet
│   │   ├── js/
│   │   │   └── main.js                   # Frontend logic & API calls
│   │   └── assets/                       # Images and static files
│   │       └── xtrema-logo.png
│   │
│   ├── pickup/                           # Main Django app
│   │   ├── models.py                     # Data models (UserLogin, PickupRequest)
│   │   ├── views.py                      # API views and endpoints
│   │   ├── serializers.py                # REST serializers
│   │   ├── urls.py                       # URL routing
│   │   ├── utils.py                      # CSV export utilities
│   │   ├── admin.py                      # Django admin configuration
│   │   ├── tests.py                      # Unit tests
│   │   ├── apps.py                       # App configuration
│   │   ├── __init__.py
│   │   └── migrations/                   # Database migrations
│   │       ├── 0001_initial.py
│   │       ├── 0002_userlogin.py
│   │       ├── 0003_remove_pickuprequest_name_remove_pickuprequest_phone_and_more.py
│   │       └── __init__.py
│   │
│   ├── api/                              # API app (extensible)
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── tests.py
│   │   ├── __init__.py
│   │   └── migrations/
│   │       └── __init__.py
│   │
│   └── xtrema_backend/                   # Django project settings
│       ├── settings.py                   # CORS, installed apps, database config
│       ├── urls.py                       # URL configuration
│       ├── asgi.py                       # ASGI configuration
│       ├── wsgi.py                       # WSGI configuration
│       └── __init__.py
```

---

## 🔌 API Endpoints

### 1. User Authentication
```
POST /api/login/

Request:
{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "status": "success|error",
  "message": "Login successful|User registered successfully|Error message",
  "user_id": 1,
  "email": "user@example.com"
}
```

### 2. Schedule Pickup
```
POST /api/pickup/

Request:
{
  "address": "123 Main Street",
  "pincode": "560001",
  "state": "Karnataka",
  "landmark": "Near City Center",
  "pickup_date": "2026-01-20",
  "plastic_kg": 3.0,
  "metal_kg": 1.0,
  "glass_kg": 0.5,
  "wood_kg": 0.2,
  "trash_kg": 0.3
}

Response:
{
  "status": "success",
  "points": 60,
  "message": "Pickup scheduled successfully"
}
```

---

## 🚀 Technology Stack

### Backend
- **Framework**: Django 3.2+
- **REST API**: Django REST Framework
- **Database**: SQLite3
- **CORS**: django-cors-headers
- **Python**: 3.8+

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Responsive design
- **JavaScript**: Vanilla JS (ES6+)
- **API Communication**: Fetch API

### Data Management
- **CSV Export**: Python csv module
- **Data Format**: CSV (comma-separated values)

---

## 📊 User Flow & Navigation

```
1. Login Page (login.html)
   ↓
2. Upload Page (upload.html)
   ↓
3. Report Page (report.html)
   ↓
4. Pickup Page (pickup.html)
   ↓
5. Success Modal Confirmation
   ↓
6. Points Page (points.html)
   ↓
7. Profile Page (profile.html)
```

---

## 💾 Data Models

### UserLogin Model
| Field | Type | Description |
|-------|------|-------------|
| id | Primary Key | Auto-incremented user ID |
| email | EmailField (unique) | User email address |
| password | CharField | User password (plain text in v1) |
| created_at | DateTimeField | Timestamp of registration |

### PickupRequest Model
| Field | Type | Description |
|-------|------|-------------|
| id | Primary Key | Auto-incremented pickup ID |
| address | TextField | Pickup location address |
| pincode | CharField | Postal code |
| state | CharField | State/Province |
| landmark | CharField | Location landmark |
| pickup_date | DateField | Scheduled pickup date |
| plastic_kg | FloatField | Plastic waste in kg |
| metal_kg | FloatField | Metal waste in kg |
| glass_kg | FloatField | Glass waste in kg |
| wood_kg | FloatField | Wood waste in kg |
| trash_kg | FloatField | Other trash in kg |
| total_points | IntegerField | Calculated reward points |
| created_at | DateTimeField | Timestamp of submission |

---

## 🎨 Features Breakdown

### Login System
- Dual-purpose login/registration endpoint
- Automatic user creation on first login
- Plain text password storage (v1)
- Email uniqueness validation
- Session-based tracking
- CSV export with timestamp

### Pickup Booking System
- Address validation and storage
- Multiple waste category inputs
- Date scheduling capability
- Automatic points calculation
- Confirmation feedback
- CSV data export

### Points Calculation Logic
```
Base Points: plastic_kg × 20
Additional: Points for other materials (metal, glass, wood, trash)
Total Points: Sum of all weighted materials
Rewards: Displayed on points.html
```

### Data Export System
- Real-time CSV generation
- Automatic export on API calls
- Structured data columns
- Timestamp tracking
- No file size limitations in v1

---

## 🔧 Configuration

### CORS Settings
```python
CORS_ALLOWED_ORIGINS = ["*"]  # Allow all origins (development only)
```

### Database
- **Type**: SQLite3
- **Location**: `xtrema_backend/db.sqlite3`
- **Migrations**: Auto-applied on server start

### Django Settings
- **Debug Mode**: Can be enabled for development
- **Installed Apps**: django.contrib.* + DRF + corsheaders
- **Middleware**: CORS, authentication, session management

---

## 🚦 Installation & Setup

### Prerequisites
- Python 3.8 or higher
- pip package manager
- Virtual environment (recommended)

### Backend Setup
```bash
cd xtrema_backend
pip install django djangorestframework django-cors-headers
python manage.py makemigrations
python manage.py migrate
python manage.py runserver
# Server runs at http://127.0.0.1:8000
```

### Frontend Setup
```bash
# Option 1: Simple HTTP Server
python -m http.server 8001 --directory frontend
# Access at http://localhost:8001/login.html

# Option 2: Open in Browser
# Simply open frontend/login.html in your web browser
```

---

## ✅ Testing Workflow

1. Navigate to `login.html`
2. Enter email: `test@example.com`, password: `password123`
3. Click login → Redirects to upload.html
4. Click "Generate Report" → Shows waste breakdown
5. Click "Pick up" → Navigates to pickup.html
6. Fill pickup details:
   - Address: "123 Test Street"
   - Pincode: "560001"
   - State: "Karnataka"
   - Landmark: "City Center"
   - Plastic: 3kg
   - Other materials: Add as needed
   - Pickup Date: Select future date
7. Click "Scheduled Pick up" → Success modal appears
8. Click "OK" → Redirects to points.html showing earned points
9. Click "Profile" → Shows user profile with history

**CSV Files Generated**:
- `login_data.csv` - Updated after each login
- `pickup_data.csv` - Updated after each pickup scheduling

---

## 📝 Notes & Known Limitations (v1)

### Security Considerations
- ⚠️ Passwords stored in plain text (implement hashing in production)
- ⚠️ CORS allows all origins (restrict to specific domains in production)
- ⚠️ No JWT or token-based authentication (add for scalability)
- ⚠️ No CSRF token validation currently enabled

### Feature Limitations
- 🔹 Image upload stub only (integration with Google Vision API pending)
- 🔹 No email verification system
- 🔹 No payment gateway integration
- 🔹 SQLite for development (use PostgreSQL in production)
- 🔹 No user profile picture storage
- 🔹 Points cannot be redeemed in v1

### Data Limitations
- 🔹 CSV exports to project root directory
- 🔹 No data pagination in large datasets
- 🔹 No data filtering or search functionality
- 🔹 No reporting dashboard (basic static report page)

---

## 🚀 Future Enhancements (Roadmap)

### Phase 2 - Enhanced Features
- [ ] Google Vision API integration for waste classification
- [ ] Email verification and password reset
- [ ] JWT token-based authentication
- [ ] Admin dashboard with analytics
- [ ] User profile pictures
- [ ] Points redemption system
- [ ] Email notifications for pickup confirmation

### Phase 3 - Advanced Features
- [ ] Mobile app (React Native/Flutter)
- [ ] Payment gateway integration (Razorpay/Stripe)
- [ ] Real-time tracking of pickups (Google Maps integration)
- [ ] Leaderboards and gamification
- [ ] Environmental impact calculator
- [ ] Integration with waste management partners

### Phase 4 - Scale & Optimization
- [ ] PostgreSQL database migration
- [ ] Redis caching layer
- [ ] Elasticsearch for search functionality
- [ ] Celery for background tasks
- [ ] Docker containerization
- [ ] Kubernetes deployment
- [ ] Multi-language support

---

## 📞 Support & Contact

For issues, feature requests, or contributions, please refer to the project documentation or contact the development team.

**Project**: Xtrema Waste Management System  
**Version**: 1.0.0  
**Last Updated**: January 16, 2026  
**Status**: Active Development

---

## 📄 License & Attribution

This project is part of the waste management and sustainability initiative. All code and documentation are provided as-is for educational and commercial purposes.

