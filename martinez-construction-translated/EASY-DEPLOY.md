# 🚀 ONE-CLICK DEPLOYMENT GUIDE
## Get Your Site Live in 15 Minutes!

---

## 🎯 Option 1: Railway.app (EASIEST - Recommended)

Railway automatically deploys from GitHub with zero config needed!

### Step 1: Setup External Services (5 minutes)

#### A) MongoDB Atlas (Database)
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up free → Create cluster (M0 Free)
3. Database Access → Add User:
   - Username: `admin`
   - Password: Click "Autogenerate" → **COPY THIS PASSWORD**
4. Network Access → Add IP: `0.0.0.0/0` (allow all)
5. Database → Connect → Drivers:
   ```
   mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/martinez?retryWrites=true&w=majority
   ```
   **COPY THIS STRING** (replace YOUR_PASSWORD with actual password)

#### B) Cloudinary (Images)
1. Go to https://cloudinary.com/users/register_free
2. Sign up free → Dashboard:
   - **Cloud Name**: Copy this (e.g., `dxxxxxx`)
   - **API Key**: Copy this (e.g., `123456789`)
   - **API Secret**: Click eye icon → Copy this

### Step 2: Push to GitHub (2 minutes)

```bash
# Extract the ZIP file you downloaded
cd martinez-construction-translated

# Initialize git
git init
git add .
git commit -m "Initial commit"

# Create GitHub repo (go to github.com/new)
# Then push:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy Backend on Railway (3 minutes)

1. Go to https://railway.app → Sign up with GitHub
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your repository
4. Railway detects it → Click **"Add variables"**
5. Add these environment variables:

```
MONGODB_URI = mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/martinez?retryWrites=true&w=majority
ADMIN_TOKEN = ChooseAnyPasswordHere123!
CLOUDINARY_CLOUD_NAME = dxxxxxx
CLOUDINARY_API_KEY = 123456789
CLOUDINARY_API_SECRET = your_secret_here
PORT = 5000
NODE_ENV = production
FRONTEND_URL = https://martinez-construction.up.railway.app
```

6. Click **"Deploy"**
7. Wait 2-3 minutes → Copy your backend URL:
   ```
   https://martinez-construction-backend.up.railway.app
   ```

### Step 4: Deploy Frontend on Railway (3 minutes)

1. Railway Dashboard → **"New Project"** → **"Deploy from GitHub repo"**
2. Same repository → Railway asks "Multiple services?" → **Yes**
3. Select `/frontend` directory
4. Add variables:

```
VITE_API_URL = https://martinez-construction-backend.up.railway.app/api
VITE_ADMIN_TOKEN = SamePasswordAsBackend123!
```

5. Click **"Deploy"**
6. Wait 2-3 minutes → **DONE!** 🎉

Your site is live at:
```
https://martinez-construction.up.railway.app
```

### Step 5: Update Backend CORS (1 minute)

1. Go back to backend service in Railway
2. Variables → Edit `FRONTEND_URL`
3. Change to your actual frontend URL
4. Save (auto-redeploys)

---

## 🎯 Option 2: Vercel + Render (Also Easy)

### Deploy Backend to Render

1. Go to https://render.com → Sign up
2. **New** → **Web Service** → Connect GitHub
3. Settings:
   - Root Directory: `backend`
   - Build: `npm install`
   - Start: `npm start`
   - Add environment variables (same as Railway above)
4. **Create Web Service** → Copy backend URL

### Deploy Frontend to Vercel

1. Go to https://vercel.com → Sign up with GitHub
2. **New Project** → Import your repository
3. Framework: **Vite**
4. Root Directory: `frontend`
5. Environment Variables:
   ```
   VITE_API_URL = https://your-backend.onrender.com/api
   VITE_ADMIN_TOKEN = YourAdminPassword
   ```
6. **Deploy** → Done! 🎉

---

## ✅ TESTING YOUR LIVE SITE

### Test These URLs:

1. **Homepage**: `https://your-site.com`
   - Should load with "We respond within 24 hours" tagline

2. **Health Check**: `https://your-backend.com/api/health`
   - Should show: `{"status":"OK"...}`

3. **Contact Form**: `https://your-site.com/contact`
   - Submit form → Check `constructionmartinez21@gmail.com`
   - **IMPORTANT**: Click confirmation link (first time only!)

4. **Admin Panel**: `https://your-site.com/admin/upload`
   - Login with your `ADMIN_TOKEN`
   - Upload a test image

---

## 🆘 IF SOMETHING DOESN'T WORK

### "Failed to fetch" error on frontend
**Fix**: 
- Check `VITE_API_URL` in frontend points to backend URL
- Update `FRONTEND_URL` in backend to match frontend URL

### Images won't upload
**Fix**: Double-check Cloudinary credentials (Cloud Name, API Key, API Secret)

### Database connection error
**Fix**: 
- Verify MongoDB password is correct
- Ensure `0.0.0.0/0` is in IP whitelist

### Contact form not working
**Fix**: Check email for FormSubmit confirmation → Click link

---

## 💰 COST

Everything is **100% FREE**:
- ✅ MongoDB Atlas: Free 512MB
- ✅ Cloudinary: Free 25GB
- ✅ Railway: Free $5/month credits (enough for this site)
- ✅ Vercel: Free unlimited

**Total: $0/month** 🎉

---

## 🎊 YOU'RE DONE!

Your Martinez Construction website is now **LIVE** on the internet!

**Share it**:
- ✅ https://your-site.com
- ✅ Add custom domain in Railway/Vercel settings
- ✅ Start getting customer inquiries!

---

## 📞 Quick Links

- **Railway Dashboard**: https://railway.app/dashboard
- **MongoDB Atlas**: https://cloud.mongodb.com
- **Cloudinary**: https://cloudinary.com/console
- **GitHub Repo**: https://github.com/YOUR_USERNAME/YOUR_REPO

---

**Need help?** Check the logs:
- Railway: Dashboard → Service → Deployments → View Logs
- Browser: F12 → Console tab
