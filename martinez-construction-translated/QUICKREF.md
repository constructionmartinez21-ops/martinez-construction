# 📌 Quick Reference Card

## 🔑 Key Changes From Original

### Technology Stack
```
OLD (ICP)                    →  NEW (Standard Web)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Motoko Canisters             →  Node.js + Express
ICP Principal Auth           →  JWT/Token Auth
Canister Memory              →  MongoDB Atlas
ICP Blob Storage             →  Cloudinary
@dfinity/agent               →  Axios
Internet Identity            →  Simple token login
```

### New Features Added
✅ Image uploads via Cloudinary (roofing, concrete, fencing)  
✅ Contact form via FormSubmit.co  
✅ Tagline: "We respond within 24 hours"  
✅ Token-based admin authentication  

### Preserved (NO CHANGES)
✅ All visual design and styling  
✅ All routes and pages  
✅ All components structure  
✅ Color scheme and branding  

---

## 🚀 Quick Setup

### Prerequisites Setup
1. **MongoDB Atlas**: [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. **Cloudinary**: [cloudinary.com](https://cloudinary.com)
3. **GitHub** repository with code

### Environment Variables Needed

#### Backend `.env`
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/martinez-construction
ADMIN_TOKEN=YourSecurePassword123
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
FRONTEND_URL=https://your-frontend-url.com
```

#### Frontend `.env`
```env
VITE_API_URL=https://your-backend-url.com/api
VITE_ADMIN_TOKEN=SameAsBackendToken123
```

---

## 📦 Deployment Checklist

### Render.com Deployment

**Backend (Web Service)**
- [x] Root Directory: `backend`
- [x] Build Command: `npm install`
- [x] Start Command: `npm start`
- [x] Add all environment variables

**Frontend (Static Site)**
- [x] Root Directory: `frontend`
- [x] Build Command: `npm install && npm run build`
- [x] Publish Directory: `dist`
- [x] Add environment variables

---

## 🔐 Admin Access

**URL**: `/admin/upload`  
**Token**: Whatever you set as `ADMIN_TOKEN` in backend `.env`

Token is stored in localStorage after first login.

---

## 📧 Contact Form Setup

**Email**: constructionmartinez21@gmail.com  
**First Submission**: Must confirm via email link from FormSubmit.co  
**After Confirmation**: All future submissions work automatically  

---

## 📊 API Endpoints Quick Reference

### Public
```
GET  /api/testimonials/approved
POST /api/testimonials
GET  /api/gallery
GET  /api/gallery/:serviceType
POST /api/estimates
GET  /api/about
```

### Admin (requires Authorization: Bearer YOUR_TOKEN)
```
GET    /api/admin/verify
POST   /api/admin/gallery (multipart/form-data)
DELETE /api/admin/gallery/:id
PUT    /api/admin/testimonials/:id/approve
DELETE /api/admin/testimonials/:id
GET    /api/admin/estimates
PUT    /api/admin/estimates/:id/process
```

---

## 🎨 Routes (Unchanged)

```
/                    - Home page
/about              - About page
/services           - Services overview
/services/roofing   - Roofing service
/services/concrete  - Concrete service
/services/fencing   - Fencing service
/gallery            - Gallery page
/contact            - Contact form
/insurance          - Insurance info
/request-estimate   - Estimate form
/admin/upload       - Admin panel
```

---

## 🔧 Common Commands

### Development
```bash
# Backend
cd backend && npm run dev

# Frontend  
cd frontend && npm run dev
```

### Production Build
```bash
# Frontend only (backend runs as-is)
cd frontend && npm run build
```

### Check Deployment
```bash
# Backend health
curl https://your-backend.onrender.com/api/health

# Should return:
{"status":"OK","message":"Martinez Construction API is running"}
```

---

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| Contact form not sending | Confirm FormSubmit email link |
| Images not uploading | Check Cloudinary credentials |
| Admin can't login | Verify ADMIN_TOKEN matches on both sides |
| "Failed to fetch" errors | Check VITE_API_URL points to backend |
| Database connection error | Verify MongoDB URI and IP whitelist |
| CORS errors | Update FRONTEND_URL in backend env vars |

---

## 📞 Test URLs After Deployment

- [ ] `https://your-site.com` - Homepage loads
- [ ] `https://your-site.com/contact` - Contact form works
- [ ] `https://your-site.com/admin/upload` - Admin login works
- [ ] `https://your-backend.com/api/health` - Backend is alive

---

## 🎉 You're Done!

Website is now:
✅ Running on standard web infrastructure  
✅ Easy to deploy anywhere  
✅ Same look and feel as original  
✅ Ready for customer traffic  

**Deploy and enjoy! 🚀**
