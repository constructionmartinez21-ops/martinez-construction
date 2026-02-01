import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { adminAuth } from './middleware.js';
import { upload, uploadToCloudinary, deleteFromCloudinary } from './cloudinary.js';
import { 
  ContentSection, 
  Testimonial, 
  GalleryImage, 
  EstimateRequest,
  AboutSection 
} from './models.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Initialize default About Section if it doesn't exist
async function initializeAboutSection() {
  const existing = await AboutSection.findOne({ id: 'about' });
  if (!existing) {
    await AboutSection.create({
      id: 'about',
      title: 'About Martinez Construction',
      subtitle: '23+ Years of Quality Craftsmanship in Bell County',
      story: 'Martinez Construction was founded over 23 years ago with a simple mission: to provide Bell County homeowners and businesses with honest, quality construction services they can trust. What started as a small family operation has grown into one of the area\'s most respected contractors, but our core values remain unchanged.\n\nWe specialize in three essential services—roofing, concrete, and fencing—because we believe in doing a few things exceptionally well rather than many things adequately. This focused approach allows us to maintain the highest standards of craftsmanship and stay current with the best materials and techniques in our fields.\n\nAs a family-owned business, we understand that your home is more than just a building—it\'s where your family lives, grows, and creates memories. That\'s why we treat every project with the care and attention we\'d give our own homes. When you work with Martinez Construction, you\'re not just hiring a contractor; you\'re partnering with neighbors who are invested in the community we all share.\n\nOver the years, we\'ve built our reputation one satisfied customer at a time. We\'re proud that much of our business comes from referrals and repeat customers who trust us with their homes and recommend us to their friends and family. That trust is something we never take for granted.',
      integrity: 'We believe in honest assessments, transparent pricing, and doing what we say we\'ll do. Your trust is our most valuable asset.',
      quality: 'We never cut corners. Every project receives the same attention to detail and commitment to excellence, regardless of size.',
      community: 'As a local family business, we\'re invested in Bell County. Your neighbors are our neighbors, and we treat every property like our own.',
      service: 'We measure success by customer satisfaction. From the first call to the final walkthrough, we\'re here to make your experience exceptional.',
      reason1: 'Licensed & Insured',
      reason2: '23+ Years Experience',
      reason3: 'Local Family Business',
      reason4: 'Quality Guaranteed',
      serviceArea: 'We proudly serve Bell County and its surrounding areas, including: Killeen • Temple • Harker Heights • Belton • Copperas Cove • Fort Hood',
      testimonials: [
        'The Martinez team was incredible. They were fast, courteous, and the quality of their work exceeded our expectations. I recommend them to all my friends and neighbors in Bell County.',
        'We had both roofing and fencing work done by Martinez Construction. The finished product is fantastic, and their customer service is top-notch. We wouldn\'t use anyone else.',
        'I\'ve worked with a lot of contractors over the years, but Martinez Construction stands out for their honesty and professionalism. Highly recommend them.',
        'Martinez Construction helped us navigate the insurance process and made everything so easy. The final results are even better than we hoped for.',
        'Their attention to detail is unmatched. The team was professional, and the end result is simply stunning. Thank you, Martinez Construction!'
      ]
    });
    console.log('✅ Default About Section created');
  }
}

// Initialize on startup
initializeAboutSection();

// ==================== PUBLIC ROUTES ====================

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Martinez Construction API is running' });
});

// Get all content sections
app.get('/api/content', async (req, res) => {
  try {
    const content = await ContentSection.find().sort({ lastModified: -1 });
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get approved testimonials
app.get('/api/testimonials/approved', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ approved: true }).sort({ created: -1 });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add testimonial (public)
app.post('/api/testimonials', async (req, res) => {
  try {
    const testimonial = new Testimonial({
      ...req.body,
      id: `testimonial-${Date.now()}`,
      created: Date.now(),
      approved: false // Requires admin approval
    });
    await testimonial.save();
    res.status(201).json(testimonial);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all gallery images
app.get('/api/gallery', async (req, res) => {
  try {
    const images = await GalleryImage.find().sort({ timestamp: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get gallery images by service type
app.get('/api/gallery/:serviceType', async (req, res) => {
  try {
    const images = await GalleryImage.find({ 
      serviceType: req.params.serviceType 
    }).sort({ timestamp: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit estimate request (public)
app.post('/api/estimates', async (req, res) => {
  try {
    const estimate = new EstimateRequest({
      ...req.body,
      id: `estimate-${Date.now()}`,
      submitted: Date.now(),
      processed: false
    });
    await estimate.save();
    res.status(201).json(estimate);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get About Section
app.get('/api/about', async (req, res) => {
  try {
    const about = await AboutSection.findOne({ id: 'about' });
    res.json(about);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==================== ADMIN ROUTES ====================

// Verify admin token
app.get('/api/admin/verify', adminAuth, (req, res) => {
  res.json({ isAdmin: true });
});

// Get all testimonials (including unapproved)
app.get('/api/admin/testimonials', adminAuth, async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ created: -1 });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Approve testimonial
app.put('/api/admin/testimonials/:id/approve', adminAuth, async (req, res) => {
  try {
    const testimonial = await Testimonial.findOneAndUpdate(
      { id: req.params.id },
      { approved: true },
      { new: true }
    );
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }
    res.json(testimonial);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete testimonial
app.delete('/api/admin/testimonials/:id', adminAuth, async (req, res) => {
  try {
    const result = await Testimonial.findOneAndDelete({ id: req.params.id });
    if (!result) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upload gallery images
app.post('/api/admin/gallery', adminAuth, upload.array('images', 10), async (req, res) => {
  try {
    const { serviceType, captions } = req.body;
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No images provided' });
    }

    const uploadedImages = [];
    const captionsArray = JSON.parse(captions || '[]');

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const caption = captionsArray[i] || '';

      // Upload to Cloudinary
      const result = await uploadToCloudinary(file.buffer, `martinez-construction/${serviceType}`);

      // Save to MongoDB
      const galleryImage = new GalleryImage({
        id: `gallery-${Date.now()}-${i}`,
        serviceType,
        imageUrl: result.secure_url,
        publicId: result.public_id,
        caption,
        timestamp: Date.now()
      });

      await galleryImage.save();
      uploadedImages.push(galleryImage);
    }

    res.status(201).json(uploadedImages);
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete gallery image
app.delete('/api/admin/gallery/:id', adminAuth, async (req, res) => {
  try {
    const image = await GalleryImage.findOne({ id: req.params.id });
    if (!image) {
      return res.status(404).json({ error: 'Image not found' });
    }

    // Delete from Cloudinary
    await deleteFromCloudinary(image.publicId);

    // Delete from MongoDB
    await GalleryImage.findOneAndDelete({ id: req.params.id });

    res.json({ message: 'Image deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all estimates
app.get('/api/admin/estimates', adminAuth, async (req, res) => {
  try {
    const estimates = await EstimateRequest.find().sort({ submitted: -1 });
    res.json(estimates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get pending estimates
app.get('/api/admin/estimates/pending', adminAuth, async (req, res) => {
  try {
    const estimates = await EstimateRequest.find({ processed: false }).sort({ submitted: -1 });
    res.json(estimates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark estimate as processed
app.put('/api/admin/estimates/:id/process', adminAuth, async (req, res) => {
  try {
    const estimate = await EstimateRequest.findOneAndUpdate(
      { id: req.params.id },
      { processed: true },
      { new: true }
    );
    if (!estimate) {
      return res.status(404).json({ error: 'Estimate not found' });
    }
    res.json(estimate);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete estimate
app.delete('/api/admin/estimates/:id', adminAuth, async (req, res) => {
  try {
    const result = await EstimateRequest.findOneAndDelete({ id: req.params.id });
    if (!result) {
      return res.status(404).json({ error: 'Estimate not found' });
    }
    res.json({ message: 'Estimate deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update content section
app.put('/api/admin/content/:id', adminAuth, async (req, res) => {
  try {
    const { title, body } = req.body;
    let content = await ContentSection.findOne({ id: req.params.id });

    if (!content) {
      content = new ContentSection({
        id: req.params.id,
        title: title || '',
        body: body || '',
        lastModified: Date.now()
      });
    } else {
      if (title !== undefined) content.title = title;
      if (body !== undefined) content.body = body;
      content.lastModified = Date.now();
    }

    await content.save();
    res.json(content);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update About Section
app.put('/api/admin/about', adminAuth, async (req, res) => {
  try {
    const updateData = { ...req.body, lastModified: Date.now() };
    const about = await AboutSection.findOneAndUpdate(
      { id: 'about' },
      updateData,
      { new: true, upsert: true }
    );
    res.json(about);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
