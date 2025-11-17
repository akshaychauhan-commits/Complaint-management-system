# Push Complaint Management System to GitHub

## Quick Setup (Windows PowerShell - Administrator)

Follow these steps to push your complaint management system to GitHub under akshaychauhan account:

### Step 1: Install Git (if not already installed)
```powershell
# Download and install Git silently
$ProgressPreference = 'SilentlyContinue'
Invoke-WebRequest -Uri "https://github.com/git-for-windows/git/releases/download/v2.43.0.windows.1/Git-2.43.0-64-bit.exe" -OutFile "$env:TEMP\GitInstaller.exe"
Start-Process -FilePath "$env:TEMP\GitInstaller.exe" -ArgumentList "/VERYSILENT /NORESTART" -Wait
Start-Sleep -Seconds 5
```

### Step 2: Add Git to PATH and verify
```powershell
$env:Path += ";C:\Program Files\Git\bin"
git --version
```

### Step 3: Navigate to the project folder
```powershell
cd "C:\Users\heman\OneDrive\Desktop\Index.html"
```

### Step 4: Initialize Git repository
```powershell
git init
git config user.email "akshay@example.com"
git config user.name "Akshay Chauhan"
git add .
git commit -m "Initial commit: Complaint Management System with login, photo upload, dark theme, and localStorage persistence"
```

### Step 5: Create a GitHub repository
1. Go to https://github.com/new
2. Sign in with akshaychauhan account
3. Create a new repository named **complaint-management-system**
4. Do NOT initialize with README, .gitignore, or license (we already have these files)

### Step 6: Add remote and push to GitHub
```powershell
git remote add origin https://github.com/akshaychauhan/complaint-management-system.git
git branch -M main
git push -u origin main
```

When prompted for credentials:
- **Username**: `akshaychauhan`
- **Password**: `Akshay@2025`

### Step 7: Verify push was successful
```powershell
git remote -v
git log --oneline
```

Then visit https://github.com/akshaychauhan/complaint-management-system to see your files.

---

## Step 8 (Optional): Enable GitHub Pages for Online Hosting

To host the app online at a public URL that anyone can access:

1. Go to https://github.com/akshaychauhan/complaint-management-system
2. Click **Settings** (top menu)
3. In left sidebar, click **Pages**
4. Under **Source**, select:
   - **Branch:** main
   - **Folder:** / (root)
5. Click **Save**

Your app will be live at:
```
https://akshaychauhan.github.io/complaint-management-system/complaint-management.html
```

Share this link with anyone to open the app on any device (desktop/mobile/tablet).

---

## Files Pushed
- `complaint-management.html` — Main app with login, complaint form, photo upload, dark/white theme, and localStorage persistence
- `open-complaint-system.bat` — Double-click to open the app locally in default browser
- `README_OPEN_LINK.md` — Instructions for use
- `GITHUB_PUSH_GUIDE.md` — This guide

---

## Features Summary

✅ **Student & Management Login** (demo credentials included)
✅ **File Complaints** with category, priority, description
✅ **Photo Upload** with persistence
✅ **Persistent Storage** (localStorage — survives browser restart)
✅ **Filter & Search** by status, priority, category, name
✅ **Update Status** (for management)
✅ **Delete Complaints**
✅ **Dark/White Theme Toggle**
✅ **Responsive Design** (mobile-friendly)

---

## Troubleshooting

**"git: command not found"**
- Git is not installed. Download from: https://git-scm.com/

**"fatal: remote origin already exists"**
```powershell
git remote remove origin
git remote add origin https://github.com/akshaychauhan/complaint-management-system.git
git push -u origin main
```

**Authentication failed**
- Make sure you're using HTTPS (not SSH)
- Double-check username: `akshaychauhan`
- Double-check password: `Akshay@2025`
- GitHub may ask for a Personal Access Token instead — if so:
  1. Go to https://github.com/settings/tokens
  2. Click **Generate new token (classic)**
  3. Name: `CMS-Push`
  4. Select scope: `repo`
  5. Generate and copy
  6. Use this token as the password instead

**Changes not showing on GitHub**
- Verify commit: `git log --oneline`
- Verify push: `git push -u origin main`
- Check the repo URL: `git remote -v`
