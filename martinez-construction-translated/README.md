# Martinez Construction - Translated Web Application

This is the **translated version** of the Martinez Construction website, migrated from Internet Computer (ICP/Caffeine/Motoko) to a standard web stack (Node.js + MongoDB + React).

## 🎯 What Was Done

### ✅ Technology Translation

| Original (ICP) | New (Standard Web) |
|----------------|-------------------|
| Motoko canisters | Node.js + Express API |
| ICP Principal auth | JWT/Token authentication |
| Canister memory | MongoDB Atlas |
| ICP blob storage | Cloudinary |
| @dfinity/agent | Axios/Fetch |

### ✅ Features Added
- **Image uploads** to Cloudinary for gallery (roofing, concrete, fencing projects)
- **Contact form** via FormSubmit.co (sends to constructionmartinez21@gmail.com)
- **Tagline added**: "We respond within 24 hours" (hero section)
- **Admin panel** with simple token-based authentication

### ✅ Preserved
- **Exact same UI/UX** - no visual changes
- **Same routes and pages**
- **Same components and styling**
- **Same color scheme and branding**

---

## 📁 Project Structure

```
martinez-construction-translated/
├── backend/                 # Node.js + Express + MongoDB
│   ├── server.js           # Main API server
│   ├── models.js           # MongoDB schemas
│   ├── middleware.js       # Admin auth
│   ├── cloudinary.js       # Image upload config
│   ├── package.json
│   └── .env.example
│
├── frontend/                # React + Vite
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js   # API calls (replaces ICP actor)
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   │   └── useQueries.js  # React Query hooks
│   │   └── ...
│   ├── package.json
│   └── .env.example
│
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)

### 1️⃣ Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials:
# - MONGODB_URI (from MongoDB Atlas)
# - ADMIN_TOKEN (create a secure password)
# - CLOUDINARY_* credentials (from Cloudinary dashboard)

# Start server
npm run dev
```

Backend will run on `http://localhost:5000`

### 2️⃣ Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env:
VITE_API_URL=http://localhost:5000/api
VITE_ADMIN_TOKEN=same-as-backend-admin-token

# Start dev server
npm run dev
```

Frontend will run on `http://localhost:5173`

---

## 🗄️ MongoDB Atlas Setup

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account → Create cluster
3. Database Access → Add user → Remember username/password
4. Network Access → Add IP `0.0.0.0/0` (allow all)
5. Clusters → Connect → Get connection string
6. Paste in `MONGODB_URI` in backend `.env`

---

## ☁️ Cloudinary Setup

1. Go to [cloudinary.com](https://cloudinary.com)
2. Create free account
3. Dashboard → Copy:
   - Cloud Name
   - API Key
   - API Secret
4. Paste in backend `.env`

---

## 📧 Contact Form Setup

The contact form is already configured to use FormSubmit.co and will send emails to **constructionmartinez21@gmail.com**.

**First submission verification:**
1. Fill out the contact form
2. FormSubmit will send a confirmation email to constructionmartinez21@gmail.com
3. Click the confirmation link
4. All future submissions will work automatically

---

## 🔐 Admin Panel Access

1. Go to `/admin/upload` page
2. Enter the `ADMIN_TOKEN` you set in `.env`
3. Token is stored in localStorage for subsequent visits

**Admin features:**
- Upload gallery images (roofing/concrete/fencing)
- Manage testimonials (approve/delete)
- View estimate requests
- Update content sections

---

## 🌐 Deployment

### Deploy Backend to Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repository
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables from `.env.example`
6. Deploy!

**Get your backend URL** (e.g., `https://martinez-construction-api.onrender.com`)

### Deploy Frontend to Render Static Site (or Netlify/Vercel)

1. Go to Render → New Static Site
2. Connect repository
3. Configure:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
4. Add environment variable:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   VITE_ADMIN_TOKEN=your-admin-token
   ```
5. Deploy!

**Alternative:** Use Netlify or Vercel (same build settings)

---

## 📋 API Endpoints

### Public Endpoints
```
GET  /api/health                          - Health check
GET  /api/testimonials/approved          - Get approved testimonials
POST /api/testimonials                    - Submit new testimonial
GET  /api/gallery                         - Get all gallery images
GET  /api/gallery/:serviceType            - Get images by service
POST /api/estimates                       - Submit estimate request
GET  /api/about                           - Get about section
GET  /api/content                         - Get all content sections
```

### Admin Endpoints (require Authorization header)
```
GET    /api/admin/verify                     - Verify admin token
GET    /api/admin/testimonials               - Get all testimonials
PUT    /api/admin/testimonials/:id/approve   - Approve testimonial
DELETE /api/admin/testimonials/:id           - Delete testimonial
POST   /api/admin/gallery                    - Upload images (multipart)
DELETE /api/admin/gallery/:id                - Delete image
GET    /api/admin/estimates                  - Get all estimates
GET    /api/admin/estimates/pending          - Get pending estimates
PUT    /api/admin/estimates/:id/process      - Mark estimate processed
DELETE /api/admin/estimates/:id              - Delete estimate
PUT    /api/admin/content/:id                - Update content section
PUT    /api/admin/about                      - Update about section
```

---

## 🎨 No Visual Changes

The frontend is **identical** to the original ICP version. Only the backend technology changed:

- Same routes (`/`, `/about`, `/services/*`, `/gallery`, etc.)
- Same components (Header, Footer, ContactForm, etc.)
- Same Tailwind styling and Martinez color scheme
- Same animations and interactions

---

## ✅ Testing Checklist

After deployment, test:

- [ ] Homepage loads with all sections
- [ ] Services pages (roofing, concrete, fencing)
- [ ] Gallery displays images
- [ ] Contact form sends email (check constructionmartinez21@gmail.com)
- [ ] Admin login works
- [ ] Admin can upload gallery images
- [ ] Testimonials display
- [ ] Estimate form submission
- [ ] Mobile responsive design
- [ ] All links work

---

## 🔧 Troubleshooting

**Contact form not working:**
- Check FormSubmit confirmation email
- Verify email address is correct
- Check browser console for errors

**Images not uploading:**
- Verify Cloudinary credentials
- Check file size (10MB limit)
- Check browser console and server logs

**Admin token not working:**
- Ensure tokens match in frontend and backend `.env`
- Clear localStorage: `localStorage.removeItem('adminToken')`

**Database connection error:**
- Verify MongoDB connection string
- Check IP whitelist (0.0.0.0/0 for all IPs)
- Ensure database user has read/write permissions

---

## 📞 Support

For issues with this translation, check:
1. Backend logs (`npm run dev` console output)
2. Frontend console (browser DevTools)
3. MongoDB Atlas logs
4. Cloudinary dashboard

---

## 🎉 Done!

Your Martinez Construction website is now:
- ✅ **Fully translated** from ICP to standard web
- ✅ **Deployment ready** for Render/Netlify/Vercel  
- ✅ **Visually identical** to the original
- ✅ **Feature complete** with image uploads and contact form

Deploy to production and start receiving customer inquiries! 🚀
