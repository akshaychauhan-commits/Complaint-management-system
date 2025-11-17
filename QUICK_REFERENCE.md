# 🚀 Quick Reference Guide

## File Overview

| File | Purpose | Type |
|------|---------|------|
| `complaint-management-enhanced.html` | 🎨 Main frontend with styling | HTML/CSS/JS |
| `server.js` | 🖥️ Express backend server | Node.js |
| `api.service.js` | 📡 Frontend API wrapper | JavaScript |
| `package.json` | 📦 Dependencies list | JSON |
| `.env.example` | ⚙️ Environment template | Config |
| `start.bat` | ▶️ Windows launcher | Batch |
| `start.sh` | ▶️ Linux/Mac launcher | Shell |
| `README.md` | 📖 Full documentation | Markdown |
| `SETUP_GUIDE.md` | 🔧 Setup instructions | Markdown |

---

## ⚡ Quick Commands

### Start Development Server
```bash
npm run dev
```

### Start Production Server
```bash
npm start
```

### Install Dependencies
```bash
npm install
```

### Windows Quick Start
```bash
start.bat
```

### Mac/Linux Quick Start
```bash
bash start.sh
```

---

## 🎯 Key Features at a Glance

### Frontend
✅ Modern animations  
✅ Dark/Light theme  
✅ Responsive design  
✅ Photo upload  
✅ Real-time statistics  
✅ Toast notifications  

### Backend
✅ Express.js server  
✅ MongoDB database  
✅ JWT authentication  
✅ RESTful API  
✅ Role-based access  
✅ CSV export  

---

## 🔑 Important Files Location

```
📍 Frontend: complaint-management-enhanced.html
📍 Backend: server.js
📍 Config: .env
📍 Dependencies: package.json
```

---

## 🔗 Important URLs

| Purpose | URL |
|---------|-----|
| Frontend | `file://...complaint-management-enhanced.html` |
| API Base | `http://localhost:5000/api` |
| Health Check | `http://localhost:5000/api/health` |
| MongoDB | `mongodb://localhost:27017` |

---

## 👤 Demo Logins

### Student
```
Email: student@example.com
Password: student123
```

### Management
```
Email: admin
Password: admin123
```

---

## 🛠️ Setup Checklist

- [ ] Install Node.js
- [ ] Run `npm install`
- [ ] Create `.env` from `.env.example`
- [ ] Configure MongoDB URI
- [ ] Start MongoDB service
- [ ] Run `npm run dev`
- [ ] Open `complaint-management-enhanced.html`
- [ ] Test login

---

## 📊 Technology Stack

```
Frontend:   HTML5 + CSS3 + JavaScript ES6
Backend:    Node.js + Express.js
Database:   MongoDB
Auth:       JWT + bcryptjs
Tools:      npm, nodemon
```

---

## 🎨 CSS Variables Reference

```css
Primary:     #667eea
Secondary:   #764ba2
Success:     #48bb78
Danger:      #f56565
Warning:     #ed8936
Info:        #4299e1
Light BG:    #f7fafc
Dark Text:   #2d3748
Border:      #e2e8f0
```

---

## 🔒 Security Features

✅ Password hashing (bcryptjs)  
✅ JWT authentication  
✅ CORS protection  
✅ Role-based access  
✅ Input validation  
✅ Error handling  

---

## 📱 Responsive Breakpoints

```
Desktop:  Full width (1200px+)
Tablet:   768px and below (2-column)
Mobile:   480px and below (1-column)
```

---

## 🐛 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| MongoDB connection error | Start MongoDB: `mongod` |
| Port already in use | `PORT=3000 npm run dev` |
| Module not found | Run `npm install` |
| Token expired | Login again |
| CORS error | Update `.env` CORS_ORIGIN |

---

## 📡 API Quick Reference

```bash
# Health check
curl http://localhost:5000/api/health

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin","password":"admin123"}'

# Get complaints
curl -X GET http://localhost:5000/api/complaints \
  -H "Authorization: Bearer YOUR_TOKEN"

# Create complaint
curl -X POST http://localhost:5000/api/complaints \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com",...}'
```

---

## 🎓 Next Steps

1. ✅ Complete the setup
2. ✅ Test with demo credentials
3. ✅ File a test complaint
4. ✅ Update status as management
5. ✅ Explore features
6. ✅ Check database data
7. ✅ Export CSV report

---

## 📞 Need Help?

1. Check `README.md` for full documentation
2. Review `SETUP_GUIDE.md` for detailed setup
3. Check browser console for errors
4. Verify MongoDB is running
5. Check server logs

---

## 🎉 You're All Set!

Everything is configured and ready to use.  
Happy complaint managing! 🚀

**Last Updated**: November 17, 2025  
**Version**: 2.0.0
