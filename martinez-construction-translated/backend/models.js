import mongoose from 'mongoose';

// Content Section Schema
const contentSectionSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  lastModified: { type: Number, default: Date.now }
});

// Testimonial Schema
const testimonialSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  serviceType: { 
    type: String, 
    enum: ['roofing', 'concrete', 'fencing', 'general'],
    required: true 
  },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  approved: { type: Boolean, default: false },
  created: { type: Number, default: Date.now }
});

// Gallery Image Schema
const galleryImageSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  serviceType: { 
    type: String, 
    enum: ['roofing', 'concrete', 'fencing', 'general'],
    required: true 
  },
  imageUrl: { type: String, required: true }, // Cloudinary URL
  publicId: { type: String, required: true }, // Cloudinary public ID for deletion
  caption: { type: String, default: '' },
  timestamp: { type: Number, default: Date.now }
});

// Estimate Request Schema
const estimateRequestSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  serviceType: { 
    type: String, 
    enum: ['roofing', 'concrete', 'fencing', 'general'],
    required: true 
  },
  details: { type: String, required: true },
  address: { type: String, required: true },
  submitted: { type: Number, default: Date.now },
  processed: { type: Boolean, default: false }
});

// About Section Schema
const aboutSectionSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, default: 'about' },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  story: { type: String, required: true },
  integrity: { type: String, required: true },
  quality: { type: String, required: true },
  community: { type: String, required: true },
  service: { type: String, required: true },
  reason1: { type: String, required: true },
  reason2: { type: String, required: true },
  reason3: { type: String, required: true },
  reason4: { type: String, required: true },
  serviceArea: { type: String, required: true },
  testimonials: [{ type: String }],
  lastModified: { type: Number, default: Date.now }
});

// Export Models
export const ContentSection = mongoose.model('ContentSection', contentSectionSchema);
export const Testimonial = mongoose.model('Testimonial', testimonialSchema);
export const GalleryImage = mongoose.model('GalleryImage', galleryImageSchema);
export const EstimateRequest = mongoose.model('EstimateRequest', estimateRequestSchema);
export const AboutSection = mongoose.model('AboutSection', aboutSectionSchema);
