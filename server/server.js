const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/imageDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Image Schema
const imageSchema = new mongoose.Schema({
  title: String,          // Stores the title of the image
  description: String,    // Stores the description of the image
  imageUrl: String,       // Stores the URL path where the image is saved
  createdAt: {           // Stores the timestamp when the image was created
    type: Date,          // Defines the data type as Date
    default: Date.now    // Automatically sets to current date/time if not specified
  }
});
const Image = mongoose.model('Image', imageSchema);

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads';
    // Create uploads directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Generate unique filename using timestamp
    cb(null, Date.now() + '-' + file.originalname);
  }
});

// Configure multer with storage and file type validation
const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    // Only allow image file types
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// API Routes for image operations

// GET /api/images - Retrieve all images sorted by creation date
app.get('/api/images', async (req, res) => {
  try {
    const images = await Image.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/images - Upload a new image with metadata
app.post('/api/images', upload.single('image'), async (req, res) => {
  try {
    const { title, description } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload an image' });
    }

    const imageUrl = `http://localhost:${PORT}/uploads/${req.file.filename}`;

    const newImage = new Image({
      title,
      description,
      imageUrl
    });

    await newImage.save();
    res.status(201).json(newImage);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /api/images/:id - Retrieve a single image by ID
app.get('/api/images/:id', async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);
    if (!image) {
      return res.status(404).json({ message: 'Image not found' });
    }
    res.json(image);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/images/:id - Remove an image by ID
app.delete('/api/images/:id', async (req, res) => {
  try {
    const image = await Image.findByIdAndDelete(req.params.id);
    if (!image) {
      return res.status(404).json({ message: 'Image not found' });
    }
    res.json({ message: 'Image deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});