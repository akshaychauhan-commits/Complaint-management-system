# ✅ SETUP CHECKLIST - Complaint Management System v2.0

## Pre-Installation

- [ ] Node.js installed (v14+)
- [ ] npm/yarn available
- [ ] MongoDB installed locally OR MongoDB Atlas account created
- [ ] Text editor/IDE ready
- [ ] All files downloaded

## Installation & Setup

### Step 1: Install Dependencies
```bash
npm install
```
- [ ] No errors during installation
- [ ] node_modules folder created
- [ ] package-lock.json generated

### Step 2: Environment Configuration
```bash
cp .env.example .env
```
- [ ] .env file created
- [ ] MONGODB_URI configured
- [ ] JWT_SECRET set
- [ ] PORT configured (default 5000)
- [ ] CORS_ORIGIN set

### Step 3: MongoDB Setup
Choose one:

#### Option A: Local MongoDB
```bash
mongod
```
- [ ] MongoDB service started
- [ ] Connection string: mongodb://localhost:27017/complaint-management
- [ ] Added to .env

#### Option B: MongoDB Atlas
- [ ] Account created at mongodb.com/cloud
- [ ] Cluster created
- [ ] Connection string obtained
- [ ] Added to .env (mongodb+srv://...)
- [ ] IP address whitelisted

### Step 4: Start Server
```bash
npm run dev
```
- [ ] Server starts without errors
- [ ] "MongoDB connected successfully" message shown
- [ ] "Server running on port 5000" message shown
- [ ] No port conflicts

## Frontend Testing

### Open Application
- [ ] Open `complaint-management-enhanced.html` in browser
- [ ] Page loads without errors
- [ ] Styling displays correctly
- [ ] Animations visible

### Test Login - Student
- [ ] Email field accepts input
- [ ] Password field accepts input
- [ ] Student role selected by default
- [ ] Login succeeds with: student@example.com / student123
- [ ] Dashboard loads after login

### Test Login - Management
- [ ] Switch to Management role
- [ ] Login succeeds with: admin / admin123
- [ ] Dashboard loads (without complaint form)
- [ ] Can see all complaints

## Feature Testing - Student

### Dashboard
- [ ] Stats cards display correctly
- [ ] Progress bar animates
- [ ] Dark/Light theme toggle works
- [ ] Logout button functional

### File Complaint
- [ ] All form fields visible and functional
- [ ] Date defaults to today
- [ ] Category dropdown works
- [ ] Priority dropdown works
- [ ] Photo upload works
- [ ] Preview shows uploaded image
- [ ] Submit button creates complaint
- [ ] Success notification appears
- [ ] Form clears after submission

### View Complaints
- [ ] Complaints list displays
- [ ] Filter buttons work (All, New, In Progress, Resolved)
- [ ] Status badges show correct colors
- [ ] Priority badges display correctly
- [ ] View details button opens modal
- [ ] Modal displays complaint information
- [ ] Close button works
- [ ] Click outside modal to close works

## Feature Testing - Management

### Dashboard
- [ ] All stats visible
- [ ] Progress bar shows pending vs resolved
- [ ] Cannot see complaint form section

### Manage Complaints
- [ ] Can see all student complaints
- [ ] Filter by status works
- [ ] View details modal shows all information
- [ ] Can update status dropdown
- [ ] Can add remarks
- [ ] Status changes save and reflect
- [ ] Can delete complaints
- [ ] Delete confirmation appears

### Data Persistence
- [ ] Refresh page - data persists
- [ ] New complaints appear immediately
- [ ] Updated statuses persist
- [ ] Deleted complaints are gone

## API Testing (Optional)

### Health Check
```bash
curl http://localhost:5000/api/health
```
- [ ] Response: { "status": "Server is running", ... }

### Authentication
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin","password":"admin123"}'
```
- [ ] Returns JWT token
- [ ] Token can be used for other requests

### Get Complaints
```bash
curl -X GET http://localhost:5000/api/complaints \
  -H "Authorization: Bearer YOUR_TOKEN"
```
- [ ] Returns array of complaints
- [ ] Only shows student's complaints (if student role)
- [ ] Shows all complaints (if management role)

## Theme Testing

### Dark Theme
- [ ] Toggle works
- [ ] All elements styled correctly
- [ ] Text contrast adequate
- [ ] Preference persists after refresh

### Light Theme
- [ ] Toggle works
- [ ] All elements styled correctly
- [ ] Text contrast adequate
- [ ] Preference persists after refresh

## Responsive Design Testing

### Desktop (1200px+)
- [ ] All columns display
- [ ] Stats in 4-column grid
- [ ] Form full width
- [ ] Table scrolls smoothly

### Tablet (768px)
- [ ] Single-column forms
- [ ] Stats in 2-column grid
- [ ] Mobile menu visible
- [ ] Touch-friendly buttons

### Mobile (480px)
- [ ] Single-column layout
- [ ] Stats stacked vertically
- [ ] Form fields full width
- [ ] Buttons stack vertically

## Animations

- [ ] Login page fade-in animation
- [ ] Form slide-up animation
- [ ] Stat cards hover effects
- [ ] Button hover transforms
- [ ] Progress bar shimmer effect
- [ ] Notifications slide-in/out
- [ ] Modal animations
- [ ] Status badge pulse effect

## Database

### MongoDB Local
- [ ] Database created: `complaint-management`
- [ ] Collections created: `users`, `complaints`
- [ ] Data persists after server restart

### MongoDB Atlas
- [ ] Connection successful
- [ ] Cluster accessible
- [ ] Data visible in Atlas dashboard

## Browser Console

- [ ] No JavaScript errors
- [ ] No CORS errors
- [ ] No 404 errors
- [ ] No undefined variables

## Deployment Preparation

- [ ] All dependencies documented in package.json
- [ ] Environment variables documented in .env.example
- [ ] Database connection tested
- [ ] API endpoints tested
- [ ] Frontend build optimized
- [ ] Error handling in place
- [ ] Logging configured

## Performance

- [ ] Page load time < 3 seconds
- [ ] Animations smooth (60fps)
- [ ] No memory leaks
- [ ] API response time < 500ms
- [ ] Database queries optimized

## Security

- [ ] Login credentials working
- [ ] Passwords hashed in database
- [ ] JWT tokens valid
- [ ] CORS properly configured
- [ ] No sensitive data in console
- [ ] No hardcoded secrets
- [ ] Input validation working

## Documentation

- [ ] README.md complete and clear
- [ ] SETUP_GUIDE.md detailed
- [ ] QUICK_REFERENCE.md accessible
- [ ] Code comments present
- [ ] API documentation complete
- [ ] Error messages helpful

## Troubleshooting Tests

### Test MongoDB Disconnect
- [ ] Server shows error
- [ ] Graceful error handling
- [ ] Can reconnect

### Test Invalid Credentials
- [ ] Error message displayed
- [ ] Cannot login with wrong password
- [ ] Security working

### Test Session Expiration
- [ ] Token expires after 24 hours
- [ ] User redirected to login
- [ ] Session cleared

### Test File Upload Limit
- [ ] File upload works for <5MB
- [ ] File upload fails for >5MB
- [ ] Error message displayed

## Final Checks

### Code Quality
- [ ] No console errors
- [ ] No unused variables
- [ ] Consistent formatting
- [ ] Proper error handling
- [ ] Comments where needed

### User Experience
- [ ] Intuitive navigation
- [ ] Clear error messages
- [ ] Helpful notifications
- [ ] Responsive design
- [ ] Accessible colors
- [ ] Mobile-friendly

### Performance
- [ ] Fast load times
- [ ] Smooth animations
- [ ] No lag on interactions
- [ ] Efficient database queries
- [ ] Optimized assets

## Deployment

- [ ] Code committed to git
- [ ] .env excluded from repo
- [ ] node_modules in .gitignore
- [ ] README in repo
- [ ] Documentation complete
- [ ] Ready for production

## Success Indicators

✅ All checkboxes should be checked before deployment

If any item is unchecked:
1. Review relevant section
2. Fix the issue
3. Re-test
4. Mark checkbox

## Sign-Off

- **Date Completed**: _______________
- **Tested By**: _______________
- **Status**: _____ Ready for Production
- **Notes**: 
  ```
  _____________________________________________
  _____________________________________________
  _____________________________________________
  ```

---

**When all items are checked, your system is ready for production use!** 🎉

**Version**: 2.0.0  
**Last Updated**: November 17, 2025
