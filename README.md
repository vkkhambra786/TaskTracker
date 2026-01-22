# Employee Task Tracker - Full Stack Application

A comprehensive full-stack application for managing employees and tasks with role-based access control.

## 🚀 Features

### Backend (Node.js + Express + MySQL)
- ✅ JWT Authentication with bcrypt password hashing
- ✅ Role-based access control (Admin & Employee)
- ✅ RESTful API with proper error handling
- ✅ SQL JOIN operations for optimized queries
- ✅ Clean architecture (MVC pattern)
- ✅ Input validation with express-validator
- ✅ CORS enabled for frontend communication

### Frontend (React)
- ✅ Role-based routing and authentication
- ✅ Admin Dashboard (manage employees & tasks)
- ✅ Employee Dashboard (view & update assigned tasks)
- ✅ Responsive design
- ✅ Real-time task status updates
- ✅ Task filtering by status and employee
- ✅ Statistics dashboard

### Bonus Features Implemented
- ✅ Role-based route protection in React
- ✅ Filters (by status, assigned employee)
- ✅ Task statistics
- ✅ Overdue task indicators
- ✅ Clean and modern UI

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd full-stack
```

### 2. Database Setup

#### Create Database
```bash
# Login to MySQL
mysql -u root -p

# Create database and import schema
mysql -u root -p < backend/database/schema.sql
```

Or manually:
```sql
CREATE DATABASE employee_task_tracker;
USE employee_task_tracker;
```

Then run the SQL commands from `backend/database/schema.sql`

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your database credentials
# Required variables:
# - DB_HOST=localhost
# - DB_USER=root
# - DB_PASSWORD=your_password
# - DB_NAME=employee_task_tracker
# - JWT_SECRET=your_secret_key
# - PORT=5000
```

### 4. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file if needed (default: http://localhost:5000/api)
```

### 5. Running the Application

#### Start Backend Server
```bash
# From backend directory
npm start

# Or for development with auto-reload
npm run dev
```

Server will run on: http://localhost:5000

#### Start Frontend Application
```bash
# From frontend directory (in a new terminal)
npm start
```

Application will open on: http://localhost:3000

## 👤 Default User Credentials

### Admin Account
- **Email:** admin@example.com
- **Password:** admin123

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints


#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { "id": 1, "name": "Admin User", "email": "admin@example.com", "role": "admin" },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Get Profile
```http
GET /auth/profile
Authorization: Bearer <token>
```

### User Endpoints (Admin Only)

#### Get All Users
```http
GET /users
Authorization: Bearer <token>
```

#### Get All Employees
```http
GET /users/employees
Authorization: Bearer <token>
```

#### Get User by ID
```http
GET /users/:id
Authorization: Bearer <token>
```

### Task Endpoints

#### Create Task (Admin Only)
```http
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete Project Documentation",
  "description": "Write comprehensive documentation for the project",
  "assigned_to": 2,
  "due_date": "2026-02-01",
  "status": "pending"  // optional
}
```

#### Get All Tasks
```http
GET /tasks
Authorization: Bearer <token>

Query Parameters:
- status: pending | in_progress | completed
- assigned_to: user_id

Example: GET /tasks?status=pending&assigned_to=2
```

#### Get Task by ID
```http
GET /tasks/:id
Authorization: Bearer <token>
```

#### Update Task
```http
PUT /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated Title",          // optional
  "description": "Updated desc",     // optional
  "status": "in_progress",           // optional
  "due_date": "2026-02-15",         // optional
  "assigned_to": 3                   // optional (admin only)
}

Note: Employees can only update status of their own tasks
```

#### Delete Task (Admin Only)
```http
DELETE /tasks/:id
Authorization: Bearer <token>
```

#### Get Tasks for Specific User
```http
GET /users/:id/tasks
Authorization: Bearer <token>

Query Parameters:
- status: pending | in_progress | completed
```

#### Get Task Statistics
```http
GET /tasks/statistics
Authorization: Bearer <token>
```

### Response Format

#### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "count": 10  // for list endpoints
}
```

#### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [ ... ]  // for validation errors
}
```

## 🗂️ Project Structure

```
full-stack/
├── backend/
│   ├── config/
│   │   └── database.js          # Database connection
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── userController.js    # User management
│   │   └── taskController.js    # Task management
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   ├── roleCheck.js         # Role-based access
│   │   └── errorHandler.js      # Error handling
│   ├── models/
│   │   ├── User.js              # User model
│   │   └── Task.js              # Task model
│   ├── routes/
│   │   ├── authRoutes.js        # Auth routes
│   │   ├── userRoutes.js        # User routes
│   │   ├── taskRoutes.js        # Task routes
│   │   └── userTaskRoutes.js    # User-task routes
│   ├── database/
│   │   └── schema.sql           # Database schema
│   ├── .env.example             # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   └── server.js                # Entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Navbar.css
    │   │   └── PrivateRoute.js
    │   ├── context/
    │   │   └── AuthContext.js   # Authentication context
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Auth.css
    │   │   ├── Admin/
    │   │   │   ├── AdminDashboard.js
    │   │   │   ├── AdminDashboard.css
    │   │   │   ├── CreateTaskModal.js
    │   │   │   └── EditTaskModal.js
    │   │   └── Employee/
    │   │       ├── EmployeeDashboard.js
    │   │       └── EmployeeDashboard.css
    │   ├── services/
    │   │   ├── api.js           # Axios configuration
    │   │   ├── authService.js   # Auth API calls
    │   │   ├── userService.js   # User API calls
    │   │   └── taskService.js   # Task API calls
    │   ├── App.js               # Main app component
    │   ├── index.js             # Entry point
    │   └── index.css            # Global styles
    ├── .env.example
    ├── .gitignore
    └── package.json
```

## 🗄️ Database Schema

### Users Table
```sql
- id (INT, Primary Key, Auto Increment)
- name (VARCHAR)
- email (VARCHAR, Unique)
- password (VARCHAR, Hashed)
- role (ENUM: 'admin', 'employee')
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Tasks Table
```sql
- id (INT, Primary Key, Auto Increment)
- title (VARCHAR)
- description (TEXT)
- assigned_to (INT, Foreign Key → users.id)
- status (ENUM: 'pending', 'in_progress', 'completed')
- due_date (DATE)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

## 🔐 Security Features

- Password hashing using bcrypt
- JWT token-based authentication
- Role-based access control
- Protected API routes
- Input validation and sanitization
- SQL injection prevention (parameterized queries)
- CORS configuration

## 🎨 UI Features

### Admin Dashboard
- View all employees
- Create new tasks with assignment
- Edit existing tasks
- Delete tasks
- Filter tasks by status and employee
- View task statistics
- Responsive design

### Employee Dashboard
- View assigned tasks only
- Update task status (Pending → In Progress → Completed)
- Filter tasks by status
- View task statistics
- Overdue task indicators
- Responsive design

## 📝 Development Notes

- Backend uses MVC architecture for clean code organization
- Frontend uses React Context API for state management
- API uses SQL JOIN for efficient data retrieval
- Implements proper error handling and validation
- Role-based middleware ensures secure access control

 =
## 👨‍💻 Author

Full-Stack Developer Assignment - Employee Task Tracker

---

 
