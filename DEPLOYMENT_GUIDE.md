# 🚀 DEPLOYMENT GUIDE - Go Live with Complaint Management System

## 📋 Pre-Deployment Checklist

- [ ] All dependencies installed (`npm install`)
- [ ] MongoDB Atlas account created and configured
- [ ] `.env` file created with production values
- [ ] Server tested locally
- [ ] All features tested
- [ ] Database backed up
- [ ] Domain configured (if using custom domain)
- [ ] SSL certificate ready (for HTTPS)
- [ ] Monitoring setup complete

---

## 🌐 Deployment Options

### Option 1: Heroku (Recommended - Easiest)

#### Prerequisites:
- Heroku account (https://www.heroku.com)
- Heroku CLI installed
- Git installed
- MongoDB Atlas account

#### Steps:

1. **Login to Heroku**
```bash
heroku login
```

2. **Create Heroku App**
```bash
heroku create your-app-name-here
```

3. **Add MongoDB Atlas**
- Create cluster at https://www.mongodb.com/cloud/atlas
- Get connection string
- Set environment variable:
```bash
heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/complaint-management
```

4. **Set Production Variables**
```bash
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_production_secret_key_here
heroku config:set CORS_ORIGIN=https://your-app-name.herokuapp.com
```

5. **Deploy Code**
```bash
git push heroku main
```

6. **View Live App**
```bash
heroku open
```

7. **Check Logs**
```bash
heroku logs --tail
```

---

### Option 2: Railway.app (Modern Alternative)

#### Steps:

1. **Connect GitHub to Railway**
- Go to https://railway.app
- Click "New Project" → "Deploy from GitHub"
- Select your repository

2. **Add MongoDB Plugin**
- Click "Add" → MongoDB
- Copy connection string to variables

3. **Set Environment Variables**
```
NODE_ENV=production
JWT_SECRET=your_production_secret
MONGODB_URI=mongodb+srv://...
CORS_ORIGIN=https://your-domain.railway.app
```

4. **Deploy Automatically**
- Push to GitHub, Railway deploys automatically

---

### Option 3: AWS EC2 (More Control)

#### Steps:

1. **Launch EC2 Instance**
- Ubuntu 20.04 LTS recommended
- Select appropriate instance type
- Configure security groups

2. **Install Dependencies**
```bash
sudo apt update
sudo apt install nodejs npm
npm install
```

3. **Setup MongoDB Atlas**
- Create cluster at mongodb.com/cloud
- Get connection string

4. **Configure Environment**
```bash
cp .env.example .env
# Edit .env with production values
```

5. **Install PM2 (Process Manager)**
```bash
npm install -g pm2
pm2 start server.js --name "complaint-system"
pm2 startup
pm2 save
```

6. **Setup Nginx Reverse Proxy**
```bash
sudo apt install nginx
# Configure proxy settings
```

7. **Setup SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d yourdomain.com
```

---

### Option 4: DigitalOcean (User-Friendly)

#### Steps:

1. **Create Droplet**
- Choose Ubuntu 20.04
- Select plan
- Create droplet

2. **SSH into Droplet**
```bash
ssh root@your_ip_address
```

3. **Install Node.js**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

4. **Clone Repository**
```bash
cd /var/www
git clone your-repo-url
cd complaint-management-system
npm install
```

5. **Setup MongoDB Atlas**
- Create cluster
- Set connection string in `.env`

6. **Install PM2**
```bash
npm install -g pm2
pm2 start server.js
```

7. **Setup Nginx**
```bash
sudo apt install nginx
# Configure reverse proxy
```

---

## 🔒 Production Security Checklist

### Environment Security
- [ ] JWT_SECRET is strong (32+ characters)
- [ ] MONGODB_URI uses strong password
- [ ] Node_ENV is set to "production"
- [ ] .env file is NOT in version control
- [ ] .env is in .gitignore

### API Security
- [ ] CORS_ORIGIN is specific (not *)
- [ ] Rate limiting enabled
- [ ] Input validation on all endpoints
- [ ] Error messages don't expose system details
- [ ] HTTPS/SSL enforced

### Database Security
- [ ] MongoDB Atlas has IP whitelist
- [ ] Database user has least privileges
- [ ] Backups are automated
- [ ] Connection uses TLS/SSL

### Server Security
- [ ] Firewall configured
- [ ] SSH keys instead of passwords
- [ ] Only necessary ports open
- [ ] Security headers configured
- [ ] DDoS protection enabled

---

## 📝 Production .env Template

```bash
# Production Configuration
NODE_ENV=production
PORT=80

# MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster-name.mongodb.net/complaint-management?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_very_secure_random_string_minimum_32_characters_long

# CORS
CORS_ORIGIN=https://yourdomain.com

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_DIR=/var/uploads

# Email (if using)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

---

## 🔧 Production Server Configuration

### Add Production Build Script

Update `package.json`:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "prod": "NODE_ENV=production node server.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  }
}
```

### Enable Compression in server.js

Add before routes:
```javascript
const compression = require('compression');
app.use(compression());
```

Add to package.json dependencies:
```json
"compression": "^1.7.4"
```

---

## 📊 Monitoring & Logging

### Setup Logging

```javascript
// In server.js
const fs = require('fs');
const path = require('path');

// Create logs directory
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
}

// Log file
const logFile = path.join(logsDir, 'app.log');
const errorFile = path.join(logsDir, 'error.log');

// Simple logging
function log(message) {
    const timestamp = new Date().toISOString();
    fs.appendFileSync(logFile, `[${timestamp}] ${message}\n`);
    console.log(`[${timestamp}] ${message}`);
}

function logError(error) {
    const timestamp = new Date().toISOString();
    fs.appendFileSync(errorFile, `[${timestamp}] ${error}\n`);
    console.error(`[${timestamp}] ${error}`);
}
```

### Setup Monitoring Services

- **Heroku**: Built-in monitoring
- **New Relic**: Performance monitoring
- **Sentry**: Error tracking
- **Uptime Robot**: Uptime monitoring

---

## 🌍 Custom Domain Setup

### Option 1: Using Heroku Domain
```bash
heroku domains
# Your app automatically gets: your-app-name.herokuapp.com
```

### Option 2: Custom Domain on Heroku
```bash
heroku domains:add yourdomain.com
# Update DNS records with Heroku info
```

### Option 3: Using Cloudflare
1. Point domain to server IP
2. Setup SSL
3. Add DNS records
4. Enable caching

---

## ✅ Post-Deployment

### Verification Steps

1. **Test API Endpoints**
```bash
curl https://yourdomain.com/api/health
```

2. **Test Frontend**
- Open https://yourdomain.com/complaint-management-enhanced.html
- Test login
- File a test complaint

3. **Check Database**
- Login to MongoDB Atlas
- Verify data in collections

4. **Monitor Logs**
- Check for errors
- Verify connections

### Performance Checks

- [ ] Page loads in < 2 seconds
- [ ] API responds in < 500ms
- [ ] Database queries are fast
- [ ] No memory leaks
- [ ] SSL certificate valid

---

## 🆘 Troubleshooting Deployment

### MongoDB Connection Failed
```
Error: connect ECONNREFUSED

Solution:
- Check MONGODB_URI in .env
- Verify IP whitelist on MongoDB Atlas
- Ensure database user credentials are correct
- Test connection: mongosh "mongodb+srv://..."
```

### Port Already in Use
```
Error: listen EADDRINUSE :::PORT

Solution:
- Change PORT in .env
- Kill existing process
- Check firewall settings
```

### CORS Errors
```
Error: Access to XMLHttpRequest blocked

Solution:
- Update CORS_ORIGIN to match domain
- Check frontend URL
- Verify origin header
```

### Certificate Errors
```
Error: SSL_ERROR_RX_RECORD_TOO_LONG

Solution:
- Configure reverse proxy correctly
- Use proper SSL certificate
- Redirect HTTP to HTTPS
```

---

## 🔄 Continuous Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: "your-app-name"
          heroku_email: "your-email@example.com"
```

---

## 📈 Scaling for Growth

### Load Balancing
- Use AWS ELB or Heroku Dynos
- Distribute traffic across multiple instances

### Database Scaling
- Use MongoDB Sharding
- Setup read replicas
- Optimize indexes

### Caching
- Implement Redis
- Cache frequently accessed data
- CDN for static assets

### Background Jobs
- Use Bull Queue
- Implement job workers
- Schedule maintenance tasks

---

## 🎯 Production Checklist

### Before Going Live
- [ ] All tests passing
- [ ] Database backups configured
- [ ] Monitoring setup
- [ ] Alerts configured
- [ ] Logging working
- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] DNS records updated
- [ ] Email notifications working
- [ ] Analytics configured

### After Going Live
- [ ] Monitor performance
- [ ] Check error rates
- [ ] Verify user data
- [ ] Test all features
- [ ] Check load times
- [ ] Monitor database
- [ ] Update documentation
- [ ] Train support team

---

## 📞 Support Resources

- **Heroku Docs**: https://devcenter.heroku.com
- **MongoDB Docs**: https://docs.mongodb.com
- **Node.js Docs**: https://nodejs.org/docs
- **Express Docs**: https://expressjs.com
- **SSL/TLS Certificates**: https://letsencrypt.org

---

## 🎉 You're Live!

Once deployed, your application is accessible worldwide at:
```
https://yourdomain.com/complaint-management-enhanced.html
```

API is available at:
```
https://yourdomain.com/api
```

Monitor the logs and enjoy your production system! 🚀

---

**Last Updated**: November 17, 2025  
**Version**: 2.0.0  
**Status**: Ready for Production
