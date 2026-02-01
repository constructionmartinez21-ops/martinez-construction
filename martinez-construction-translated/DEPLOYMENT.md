# 🚀 Render Deployment Guide

Complete step-by-step instructions for deploying Martinez Construction to Render.

---

## Prerequisites

- [ ] GitHub account
- [ ] Render account (free: [render.com](https://render.com))
- [ ] MongoDB Atlas account (free: [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas))
- [ ] Cloudinary account (free: [cloudinary.com](https://cloudinary.com))
- [ ] Code pushed to GitHub repository

---

## Part 1: Setup External Services

### MongoDB Atlas (Database)

1. **Create Cluster**
   - Go to mongodb.com/cloud/atlas → Sign up (free)
   - Create new project → Build a cluster (M0 Free tier)
   - Choose cloud provider (AWS recommended) and region (closest to you)
   - Wait 3-5 minutes for cluster creation

2. **Create Database User**
   - Security → Database Access → Add New Database User
   - Authentication: Password
   - Username: `martinez_admin`
   - Password: Generate secure password (save it!)
   - Database User Privileges: Read and write to any database
   - Add User

3. **Allow Network Access**
   - Security → Network Access → Add IP Address
   - Click "Allow Access from Anywhere" (adds `0.0.0.0/0`)
   - Confirm

4. **Get Connection String**
   - Deployment → Database → Connect
   - Choose: Connect your application
   - Driver: Node.js, Version: 5.5 or later
   - Copy connection string:
     ```
     mongodb+srv://martinez_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - **Replace `<password>` with your actual password**
   - **Add database name before `?`:**
     ```
     mongodb+srv://martinez_admin:PASSWORD@cluster0.xxxxx.mongodb.net/martinez-construction?retryWrites=true&w=majority
     ```
   - Save this string!

### Cloudinary (Image Storage)

1. **Sign Up**
   - Go to cloudinary.com → Sign up (free)
   - Verify email

2. **Get Credentials**
   - Dashboard → Copy:
     - **Cloud Name**: (e.g., `dxxxxxxxx`)
     - **API Key**: (e.g., `123456789012345`)
     - **API Secret**: (click "eye" icon to reveal)
   - Save these values!

---

## Part 2: Deploy Backend to Render

1. **Create Web Service**
   - Go to [render.com](https://render.com) → Sign in
   - Dashboard → New → Web Service
   - Connect GitHub repository
   - Select your repository → Continue

2. **Configure Service**
   - **Name:** `martinez-construction-backend`
   - **Region:** Choose closest to your users
   - **Branch:** `main`
   - **Root Directory:** `backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free

3. **Add Environment Variables**
   Click "Advanced" → Add Environment Variables:

   ```
   MONGODB_URI=mongodb+srv://martinez_admin:PASSWORD@cluster0.xxxxx.mongodb.net/martinez-construction?retryWrites=true&w=majority

   ADMIN_TOKEN=ChooseASecurePasswordHere123!

   CLOUDINARY_CLOUD_NAME=dxxxxxxxx
   CLOUDINARY_API_KEY=123456789012345
   CLOUDINARY_API_SECRET=your-api-secret-here

   PORT=5000
   NODE_ENV=production
   FRONTEND_URL=https://martinez-construction.onrender.com
   ```

   **⚠️ Important:**
   - Use YOUR actual MongoDB connection string
   - Use YOUR Cloudinary credentials
   - Choose a strong ADMIN_TOKEN (save it!)
   - We'll update FRONTEND_URL after deploying frontend

4. **Deploy**
   - Click "Create Web Service"
   - Wait 5-10 minutes for build and deployment
   - Look for "Live" status with green checkmark

5. **Get Backend URL**
   - Copy your backend URL: `https://martinez-construction-backend.onrender.com`
   - Test it: Open `https://martinez-construction-backend.onrender.com/api/health`
   - Should see: `{"status":"OK","message":"Martinez Construction API is running"}`

---

## Part 3: Deploy Frontend to Render

1. **Create Static Site**
   - Render Dashboard → New → Static Site
   - Connect same GitHub repository
   - Continue

2. **Configure Service**
   - **Name:** `martinez-construction`
   - **Branch:** `main`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`

3. **Add Environment Variables**
   Click "Advanced" → Add Environment Variables:

   ```
   VITE_API_URL=https://martinez-construction-backend.onrender.com/api
   VITE_ADMIN_TOKEN=SameTokenAsBackend123!
   ```

   **⚠️ Replace with:**
   - YOUR actual backend URL (from Part 2, step 5)
   - SAME admin token you used in backend

4. **Deploy**
   - Click "Create Static Site"
   - Wait 3-5 minutes
   - Look for "Live" status

5. **Get Frontend URL**
   - Copy your frontend URL: `https://martinez-construction.onrender.com`
   - Open in browser to test!

---

## Part 4: Update Backend CORS

Now that frontend is deployed, update backend CORS:

1. Go to backend service in Render
2. Environment → Edit `FRONTEND_URL`
3. Change to: `https://martinez-construction.onrender.com` (your actual frontend URL)
4. Save → Service will redeploy automatically

---

## Part 5: Test Everything

### Test Public Features

1. **Homepage:** `https://martinez-construction.onrender.com`
   - [ ] Loads properly
   - [ ] "We respond within 24 hours" tagline visible
   - [ ] All sections display

2. **Contact Form:** `/contact`
   - [ ] Fill out form and submit
   - [ ] Success message appears
   - [ ] Check email: constructionmartinez21@gmail.com
   - [ ] **IMPORTANT:** Click confirmation link in email (first time only)

3. **Gallery:** `/gallery`
   - [ ] Page loads (may be empty initially)

4. **Services:** `/services/roofing`, `/services/concrete`, `/services/fencing`
   - [ ] All load correctly

### Test Admin Features

1. **Admin Login:** `/admin/upload`
   - [ ] Enter ADMIN_TOKEN
   - [ ] Should see upload interface

2. **Upload Images:**
   - [ ] Select images for roofing/concrete/fencing
   - [ ] Click upload
   - [ ] Should appear in gallery immediately
   - [ ] Check public gallery page

3. **Manage Content:**
   - [ ] Upload works
   - [ ] Delete works
   - [ ] Testimonials can be approved

---

## 🎉 Success!

Your site is now live at:
- **Frontend:** `https://martinez-construction.onrender.com`
- **Backend:** `https://martinez-construction-backend.onrender.com`

---

## ⚠️ Free Tier Notes

**Render Free Tier:**
- Services sleep after 15 minutes of inactivity
- First request after sleep takes ~30 seconds to wake up
- 750 hours/month free (enough for one service)

**Solutions:**
- Upgrade to paid plan ($7/month per service) for no sleep
- Use UptimeRobot.com (free) to ping your site every 5 minutes

**MongoDB Atlas Free Tier:**
- 512MB storage (plenty for this site)
- No sleep issues

**Cloudinary Free Tier:**
- 25 GB storage
- 25 GB bandwidth/month
- More than enough for a construction portfolio

---

## 🔧 Troubleshooting

### Backend won't deploy
- Check build logs in Render dashboard
- Verify all environment variables are set
- Ensure `package.json` exists in `backend/` folder

### Frontend shows "Failed to fetch"
- Check VITE_API_URL is correct
- Ensure backend is deployed and live
- Check browser console for CORS errors
- Verify FRONTEND_URL in backend matches frontend URL

### Images not uploading
- Check Cloudinary credentials
- Look at backend logs in Render
- Verify admin token is correct

### Contact form not working
- Must confirm email on first submission
- Check FormSubmit.co email
- Click confirmation link
- Try again

### Database connection error
- Verify MongoDB connection string is correct
- Check password has no special characters (or URL encode them)
- Ensure IP whitelist has 0.0.0.0/0

---

## 🎨 Custom Domain (Optional)

To use your own domain (e.g., martinezconstruction.com):

1. **Render Dashboard** → Your static site → Settings → Custom Domain
2. Add your domain
3. Follow Render's DNS instructions
4. Update FRONTEND_URL in backend environment variables

---

## 📞 Need Help?

Check:
1. Render logs (Dashboard → Service → Logs)
2. Browser console (F12 → Console tab)
3. MongoDB Atlas activity logs
4. Backend `/api/health` endpoint

---

## ✅ Final Checklist

- [ ] MongoDB Atlas cluster created and connected
- [ ] Cloudinary account configured
- [ ] Backend deployed on Render
- [ ] Frontend deployed on Render
- [ ] Backend CORS updated with frontend URL
- [ ] Contact form confirmed (check email)
- [ ] Admin panel accessible
- [ ] Image upload working
- [ ] All pages load correctly
- [ ] Mobile responsive (test on phone)

**You're done! 🚀**
