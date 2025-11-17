# 🎯 Complaint Management System - Enhanced Guide

## ✨ What's New in Version 2.0

### 1. **Enhanced Styling with JavaScript Animations**
- Smooth fade-in/slide-up animations on page load
- Hover effects with transforms and shadows
- Shimmer effects on progress bars
- Floating animations on login image
- Pulse animations on status badges
- Smooth transitions on all interactive elements

### 2. **Modern UI/UX Improvements**
- CSS Variables for consistent theming
- Gradient backgrounds and buttons
- Smooth color transitions
- Interactive stat cards with hover effects
- Enhanced modal dialogs
- Improved form validation feedback
- Toast notifications for user actions
- Responsive design for all devices

### 3. **MongoDB Database Integration**
The backend now supports persistent database storage with:

#### **Features:**
- User authentication with JWT tokens
- Password hashing with bcrypt
- Role-based access control (Student/Management)
- Complaint CRUD operations
- Real-time statistics
- CSV export functionality
- Advanced filtering and searching

#### **Database Models:**

**User Model:**
```javascript
{
  email: String (unique),
  password: String (hashed),
  name: String,
  role: String ('student' | 'management'),
  phone: String,
  createdAt: Date
}
```

**Complaint Model:**
```javascript
{
  complaintId: String (auto-generated: COMP-{timestamp}),
  studentId: ObjectId (reference to User),
  name: String,
  email: String,
  phone: String,
  category: String ('Academic' | 'Facility' | 'Financial' | 'Other'),
  priority: String ('Low' | 'Medium' | 'High'),
  description: String,
  date: String,
  time: String,
  status: String ('New' | 'In Progress' | 'Resolved' | 'Closed'),
  photo: String (Base64 encoded),
  assignedTo: ObjectId (reference to User),
  remarks: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 Backend Setup Instructions

### Prerequisites:
- Node.js (v14+)
- MongoDB (local or Atlas cloud)
- npm or yarn

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment
1. Copy `.env.example` to `.env`
2. Update the MONGODB_URI:
   - **Local MongoDB**: `mongodb://localhost:27017/complaint-management`
   - **MongoDB Atlas**: `mongodb+srv://username:password@cluster.mongodb.net/complaint-management?retryWrites=true&w=majority`

### Step 3: Start MongoDB
**For Local MongoDB:**
```bash
# Windows
mongod

# Mac/Linux
mongod --dbpath /data/db
```

**For MongoDB Atlas:**
- Already hosted in cloud, no local setup needed

### Step 4: Run Server
```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

Server will start on `http://localhost:5000`

---

## 📡 API Endpoints

### Authentication
```
POST /api/auth/register
POST /api/auth/login
```

### Complaints
```
POST   /api/complaints              - Create complaint
GET    /api/complaints              - Get all complaints
GET    /api/complaints/:id          - Get specific complaint
PUT    /api/complaints/:id          - Update complaint (management only)
DELETE /api/complaints/:id          - Delete complaint (management only)
```

### Statistics
```
GET /api/statistics                 - Get dashboard statistics
GET /api/complaints/export/csv      - Export complaints as CSV
```

### Health
```
GET /api/health                     - Server health check
```

---

## 🎨 Enhanced UI Components

### 1. **Stat Cards**
- Animated gradient text
- Shimmer hover effects
- Color-coded icons

### 2. **Progress Bars**
- Animated gradient segments
- Real-time percentage updates
- Smooth transitions

### 3. **Status Badges**
- Color-coded status indicators
- Pulse animations
- Different styles for each status

### 4. **Buttons**
- Gradient backgrounds
- Transform effects on hover/click
- Box shadow depth effects

### 5. **Form Elements**
- Smooth focus transitions
- Color-coded borders
- Helpful placeholder text

### 6. **Modal Dialogs**
- Slide-up animation
- Smooth transitions
- Click-outside to close

### 7. **Notifications**
- Slide-in toast notifications
- Auto-dismiss after 3 seconds
- Color-coded by type (success, error, info)

---

## 🌙 Dark/Light Theme

Both versions support:
- CSS variables for easy theming
- Persistent theme preference in localStorage
- Smooth transitions between themes
- Proper contrast ratios for accessibility

---

## 📱 Responsive Design

### Breakpoints:
- **Desktop**: Full layout with all features
- **Tablet** (≤768px): Single-column forms, 2-column stats
- **Mobile** (≤480px): Fully stacked layout, touch-friendly buttons

---

## 🔐 Security Features

1. **Password Hashing**: bcryptjs with salt rounds
2. **JWT Authentication**: Secure token-based auth
3. **Role-Based Access**: Student/Management role validation
4. **Input Validation**: Express-validator on backend
5. **CORS Protection**: Configurable CORS origins
6. **Error Handling**: Comprehensive error messages

---

## 📊 Usage Examples

### Register New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe",
    "role": "student",
    "phone": "1234567890"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Create Complaint
```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "category": "Academic",
    "priority": "High",
    "description": "Issue with course materials",
    "date": "2025-11-17",
    "time": "10:30"
  }'
```

### Get Statistics
```bash
curl -X GET http://localhost:5000/api/statistics \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🎯 Key Improvements Over v1.0

| Feature | v1.0 | v2.0 |
|---------|------|------|
| **Data Storage** | localStorage (local only) | MongoDB (persistent, cloud-ready) |
| **User Authentication** | Demo only | Full JWT-based auth |
| **Animations** | Basic | Advanced CSS animations |
| **Styling** | CSS | Enhanced CSS + animations |
| **Backend** | None | Express + Node.js |
| **Scalability** | Limited | Production-ready |
| **Role Management** | Basic | Advanced with permissions |
| **Reporting** | Display only | CSV export |
| **API** | None | RESTful API |
| **Security** | Basic | Password hashing + JWT |

---

## 🔄 Frontend Integration

To connect the frontend to MongoDB backend, create an API service:

```javascript
// api.service.js
const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  async login(email, password) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  }

  async createComplaint(complaint, token) {
    const res = await fetch(`${API_BASE_URL}/complaints`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(complaint)
    });
    return res.json();
  }

  async getComplaints(token) {
    const res = await fetch(`${API_BASE_URL}/complaints`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  }
}
```

---

## 📝 Files Included

```
complaint-management-system/
├── complaint-management.html          # Original v1.0 (localStorage)
├── complaint-management-enhanced.html # New v2.0 (styling + animations)
├── server.js                          # Express backend server
├── package.json                       # Node dependencies
├── .env.example                       # Environment variables template
├── README.md                          # This file
└── SETUP_GUIDE.md                     # Setup instructions
```

---

## 🆘 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify MongoDB port (default: 27017)

### JWT Token Errors
- Token may have expired (24h validity)
- Ensure token is sent in Authorization header
- Format: `Authorization: Bearer YOUR_TOKEN`

### CORS Errors
- Update CORS_ORIGIN in `.env`
- Ensure frontend URL matches origin

### File Upload Issues
- Check file size (max 5MB)
- Verify MIME type (image/* only)
- Check upload directory permissions

---

## 🎓 Demo Credentials

**Student:**
- Email: student@example.com
- Password: student123

**Management:**
- Email: admin
- Password: admin123

---

## 📞 Support

For issues or questions:
1. Check MongoDB connection
2. Review browser console for errors
3. Check server logs
4. Verify environment variables

---

**Version**: 2.0.0  
**Last Updated**: November 17, 2025  
**Status**: Production Ready ✅
