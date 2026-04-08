// ============================================
// Générateur de Rapport d'Inspection de Soudage - Backend
// Serveur Node.js + Express
// ============================================

const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

// Initialize Express app
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(express.static('public')); // Serve static files from 'public' folder

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Save uploaded files to 'uploads' folder
    const uploadsDir = path.join(__dirname, 'uploads');
    
    // Create uploads folder if it doesn't exist
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }
    
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    // Generate unique filename: timestamp + original name
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    // Only allow image files
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Seuls les fichiers image sont autorisés'));
    }
  }
});

// ============================================
// API Routes
// ============================================

// Route: Upload image
app.post('/api/upload-image', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      console.error('Aucun fichier dans la requête');
      return res.status(400).json({ error: 'Aucun fichier téléchargé' });
    }
    
    // Return the file path and information
    const fileInfo = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: `/uploads/${req.file.filename}`,
      size: req.file.size,
      mimetype: req.file.mimetype
    };
    
    console.log(`✅ Image téléchargée: ${fileInfo.originalName}`);
    res.json(fileInfo);
  } catch (error) {
    console.error('❌ Erreur de téléchargement:', error);
    res.status(500).json({ error: error.message });
  }
});

// Route: Save inspection report (optional - for database storage)
app.post('/api/save-report', (req, res) => {
  try {
    const { 
      projectName, 
      inspectorName, 
      date, 
      weldingType, 
      material, 
      thickness, 
      defects, 
      imagePath 
    } = req.body;
    
    // Here you could save to a database
    // For now, just acknowledge receipt
    const report = {
      id: Date.now(),
      projectName,
      inspectorName,
      date,
      weldingType,
      material,
      thickness,
      defects,
      imagePath,
      timestamp: new Date().toISOString()
    };
    
    console.log('Report saved:', report);
    res.json({
      success: true,
      report: report,
      message: 'Report data received successfully'
    });
  } catch (error) {
    console.error('Save error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Route: Serve uploaded images
app.get('/uploads/:filename', (req, res) => {
  const filepath = path.join(__dirname, 'uploads', req.params.filename);
  
  // Check if file exists
  if (fs.existsSync(filepath)) {
    res.sendFile(filepath);
  } else {
    res.status(404).json({ error: 'Fichier non trouvé' });
  }
});

// Root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ============================================
// Error Handling
// ============================================

// Handle multer errors (file upload)
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    console.error('❌ Multer error:', error.message);
    if (error.code === 'FILE_TOO_LARGE') {
      return res.status(400).json({ error: 'Fichier trop volumineux (max 10MB)' });
    }
    return res.status(400).json({ error: error.message });
  } else if (error && error.message && error.message.includes('Only image files')) {
    console.error('❌ Erreur de type de fichier:', error.message);
    return res.status(400).json({ error: error.message });
  } else if (error) {
    console.error('❌ Erreur de téléchargement de fichier:', error.message);
    return res.status(400).json({ error: error.message });
  }
  next();
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Erreur serveur:', err);
  res.status(500).json({ 
    error: 'Erreur interne du serveur',
    message: err.message
  });
});

// ============================================
// Start Server
// ============================================

app.listen(PORT, () => {
  console.log(`
  ╔════════════════════════════════════════════════════╗
  ║ Générateur de Rapport d'Inspection de Soudage     ║
  ║ Serveur démarré sur http://localhost:${PORT}      ║
  ╚════════════════════════════════════════════════════╝
  `);
});
