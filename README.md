# 🎯 Complaint Management System - Version 2.0

An advanced, modern complaint management system with enhanced styling, JavaScript animations, and MongoDB database integration.

![Version](https://img.shields.io/badge/version-2.0.0-blue)
![Status](https://img.shields.io/badge/status-Production%20Ready-green)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Installation](#installation)
- [Configuration](#configuration)
- [API Documentation](#api-documentation)
- [Usage Guide](#usage-guide)
- [Project Structure](#project-structure)
- [Troubleshooting](#troubleshooting)

---

## ✨ Features

### 🎨 Enhanced UI/UX
- **Modern Animations**: Smooth fade-in, slide-up, and hover effects
- **Dark/Light Theme**: Toggle-able theme with persistent storage
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Interactive Components**: Animated stat cards, progress bars, and badges
- **Gradient Effects**: Beautiful gradient backgrounds and text
- **Toast Notifications**: Real-time user feedback

### 🔐 Authentication & Authorization
- **JWT-based Authentication**: Secure token-based login
- **Password Hashing**: bcryptjs with salt rounds
- **Role-Based Access**: Student and Management roles
- **Session Management**: Automatic token handling

### 📊 Complaint Management
- **Create Complaints**: Students can file detailed complaints
- **View & Filter**: Filter by status, category, and priority
- **Update Status**: Management can track complaint progress
- **Photo Upload**: Attach photos to complaints
- **Delete Complaints**: Remove complaints when needed

### 💾 Database
- **MongoDB Integration**: Persistent data storage
- **Cloud Support**: MongoDB Atlas compatibility
- **Automatic Timestamps**: Creation and update tracking
- **Data Relationships**: User-Complaint relationships

### 📈 Analytics & Reports
- **Real-time Statistics**: Live complaint counts by status
- **Progress Visualization**: Pending vs. resolved bar chart
- **CSV Export**: Generate reports for analysis
- **Category Analysis**: Breakdown by complaint category

---

## 🛠 Tech Stack

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Advanced styling with variables and animations
- **JavaScript ES6+**: Modern JS with async/await
- **Responsive Design**: Mobile-first approach

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **JWT**: Authentication
- **bcryptjs**: Password hashing

### DevTools
- **npm**: Package management
- **nodemon**: Development auto-reload
- **CORS**: Cross-origin support

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB (local or Atlas cloud)

### One-Command Setup (Windows)
```bash
start.bat
```

### One-Command Setup (Mac/Linux)
```bash
bash start.sh
```

### Manual Setup
```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env with your MongoDB URI

# 3. Start server
npm run dev

# 4. Open frontend
# Open complaint-management-enhanced.html in browser
```

---

## 📦 Installation

### Step 1: Clone/Download
```bash
# Download the project files
cd complaint-management-system
```

### Step 2: Install Node Packages
```bash
npm install
```

This installs all required dependencies:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `jsonwebtoken` - JWT auth
- `bcryptjs` - Password hashing
- `cors` - CORS middleware
- `dotenv` - Environment variables
- `multer` - File upload
- `nodemon` - Dev tool

### Step 3: Setup MongoDB

#### Option A: Local MongoDB
```bash
# Windows (assuming MongoDB installed)
mongod

# Mac
brew services start mongodb-community

# Linux
sudo service mongod start
```

#### Option B: MongoDB Atlas (Cloud)
1. Sign up at [mongodb.com/cloud](https://www.mongodb.com/cloud)
2. Create a cluster
3. Get connection string
4. Add to `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/complaint-management
   ```

### Step 4: Start Server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

You'll see:
```
✅ MongoDB connected successfully
Server running on port 5000
```

---

## ⚙️ Configuration

### Environment Variables (.env)

Create `.env` file with:

```bash
# MongoDB
MONGODB_URI=mongodb://localhost:27017/complaint-management

# JWT
JWT_SECRET=your_secret_key_here_change_in_production

# Server
PORT=5000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3000

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_DIR=./uploads
```

### Server Port
Default: `5000`

To change:
```bash
# Set environment variable
export PORT=3000  # Linux/Mac
set PORT=3000     # Windows

npm run dev
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "student",
  "phone": "1234567890"
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "student"
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { ... }
}
```

### Complaint Endpoints

#### Create Complaint
```http
POST /complaints
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "category": "Academic",
  "priority": "High",
  "description": "Course material issue",
  "date": "2025-11-17",
  "time": "14:30",
  "photo": null
}

Response:
{
  "success": true,
  "message": "Complaint filed successfully",
  "complaint": { ... }
}
```

#### Get All Complaints
```http
GET /complaints?status=New&category=Academic
Authorization: Bearer YOUR_TOKEN

Response:
{
  "success": true,
  "count": 5,
  "complaints": [ ... ]
}
```

#### Get Single Complaint
```http
GET /complaints/{id}
Authorization: Bearer YOUR_TOKEN

Response:
{
  "success": true,
  "complaint": { ... }
}
```

#### Update Complaint
```http
PUT /complaints/{id}
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "status": "In Progress",
  "assignedTo": "507f1f77bcf86cd799439011",
  "remarks": "Looking into this issue"
}

Response:
{
  "success": true,
  "message": "Complaint updated successfully",
  "complaint": { ... }
}
```

#### Delete Complaint
```http
DELETE /complaints/{id}
Authorization: Bearer YOUR_TOKEN

Response:
{
  "success": true,
  "message": "Complaint deleted successfully"
}
```

### Analytics Endpoints

#### Get Statistics
```http
GET /statistics
Authorization: Bearer YOUR_TOKEN

Response:
{
  "success": true,
  "statistics": {
    "total": 15,
    "new": 5,
    "inProgress": 3,
    "resolved": 7,
    "byCategory": [ ... ],
    "byPriority": [ ... ]
  }
}
```

#### Export to CSV
```http
GET /complaints/export/csv
Authorization: Bearer YOUR_TOKEN

Response: CSV file download
```

### Health Check
```http
GET /health

Response:
{
  "status": "Server is running",
  "timestamp": "2025-11-17T10:30:00.000Z"
}
```

---

## 📖 Usage Guide

### For Students

1. **Login**
   - Open `complaint-management-enhanced.html`
   - Select "Student" role
   - Enter: `student@example.com` / `student123`

2. **File Complaint**
   - Fill in complaint form
   - Attach photo (optional)
   - Submit

3. **Track Complaint**
   - View all your complaints
   - See status updates
   - View details

### For Management

1. **Login**
   - Select "Management" role
   - Enter: `admin` / `admin123`

2. **View Complaints**
   - See all student complaints
   - Filter by status/category
   - View details

3. **Manage Complaints**
   - Update status
   - Assign to team
   - Add remarks
   - Delete if needed

4. **Export Reports**
   - Generate CSV
   - Analyze trends
   - Track metrics

---

## 📁 Project Structure

```
complaint-management-system/
├── complaint-management.html              # v1.0 (localStorage)
├── complaint-management-enhanced.html     # v2.0 (animations + styling)
├── server.js                              # Express server
├── api.service.js                         # Frontend API service
├── package.json                           # Dependencies
├── .env.example                           # Environment template
├── start.bat                              # Windows startup
├── start.sh                               # Linux/Mac startup
├── SETUP_GUIDE.md                         # Detailed setup
└── README.md                              # This file
```

---

## 🎨 Styling Features

### CSS Variables
```css
--primary-color: #667eea
--secondary-color: #764ba2
--success-color: #48bb78
--danger-color: #f56565
--warning-color: #ed8936
--info-color: #4299e1
```

### Animations
- `fadeIn`: Smooth opacity transition
- `slideUp`: Bottom to top movement
- `float`: Gentle up-down motion
- `pulse`: Opacity pulsing
- `shimmer`: Light reflection effect
- `spin`: Rotation loading

### Responsive Breakpoints
- **Desktop**: Full layout
- **Tablet** (≤768px): Single column
- **Mobile** (≤480px): Stack layout

---

## 🔒 Security

### Password Security
```javascript
// Passwords hashed with bcryptjs
// 10 salt rounds for maximum security
```

### JWT Tokens
```javascript
// 24-hour expiration
// HMAC SHA-256 encryption
// Bearer token authentication
```

### Input Validation
- Server-side validation
- Type checking
- Length constraints
- Enum validation

### CORS Protection
```javascript
// Configurable origins
// Credentials support
// Method whitelisting
```

---

## 🐛 Troubleshooting

### MongoDB Connection Failed
```
❌ Error: connect ECONNREFUSED 127.0.0.1:27017

Solution:
- Ensure MongoDB is running
- Check connection string
- Verify port 27017 is open
```

### Port Already in Use
```
❌ Error: listen EADDRINUSE :::5000

Solution:
PORT=3000 npm run dev
# Or kill existing process
```

### JWT Token Errors
```
❌ Error: Invalid token

Solution:
- Token may have expired (24h limit)
- Clear browser storage
- Login again
```

### File Upload Issues
```
❌ Error: File too large

Solution:
- Max file size: 5MB
- Use image formats: JPG, PNG, GIF
```

### CORS Errors
```
❌ Error: Access to XMLHttpRequest blocked by CORS policy

Solution:
- Update CORS_ORIGIN in .env
- Match frontend URL
```

---

## 📊 Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  name: String,
  role: String ('student' | 'management'),
  phone: String,
  createdAt: Date
}
```

### Complaints Collection
```javascript
{
  _id: ObjectId,
  complaintId: String (COMP-{timestamp}),
  studentId: ObjectId (ref: User),
  name: String,
  email: String,
  phone: String,
  category: String,
  priority: String,
  description: String,
  date: String,
  time: String,
  status: String,
  photo: String (Base64),
  assignedTo: ObjectId (ref: User),
  remarks: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 📝 Demo Credentials

### Student Account
```
Email: student@example.com
Password: student123
Role: Student
```

### Management Account
```
Email: admin
Password: admin123
Role: Management
```

---

## 🆕 Version History

### v2.0.0 (November 17, 2025)
- ✅ MongoDB database integration
- ✅ Enhanced styling with CSS animations
- ✅ JWT authentication system
- ✅ RESTful API endpoints
- ✅ CSV export functionality
- ✅ Improved responsive design
- ✅ Toast notifications

### v1.0.0 (Previous)
- ✅ localStorage persistence
- ✅ Basic complaint management
- ✅ Dark/light theme
- ✅ Photo upload

---

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

---

## 📄 License

MIT License - Feel free to use for personal and commercial projects

---

## 📞 Support & Contact

For issues or questions:
- Check SETUP_GUIDE.md for detailed setup
- Review API Documentation
- Check browser console for errors
- Verify MongoDB connection

---

## 🎓 Learning Resources

- **MongoDB**: https://docs.mongodb.com
- **Express.js**: https://expressjs.com
- **Node.js**: https://nodejs.org/docs
- **JWT**: https://jwt.io
- **CSS Animations**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations

---

**Made with ❤️ for efficient complaint management**

**Status**: ✅ Production Ready | **Version**: 2.0.0 | **Last Updated**: November 17, 2025
