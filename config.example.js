// ============================================
// Configuration File (Optional Advanced Setup)
// ============================================
// This file demonstrates how to customize the application
// Not used by default - for reference and advanced users only

module.exports = {
  // Server Configuration
  server: {
    port: 3000,
    host: 'localhost',
    env: 'development' // 'development' or 'production'
  },

  // File Upload Configuration
  upload: {
    maxFileSize: 10 * 1024 * 1024, // 10MB in bytes
    uploadDir: './uploads',
    allowedMimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    allowedExtensions: ['.jpg', '.jpeg', '.png', '.gif', '.webp']
  },

  // Defects Configuration
  defects: {
    list: [
      {
        id: 'crack',
        name: 'Crack',
        icon: '🔨',
        recommendation: 'Reduce cooling rate and ensure proper preheat temperature'
      },
      {
        id: 'porosity',
        name: 'Porosity',
        icon: '💨',
        recommendation: 'Improve shielding gas flow and check nozzle alignment'
      },
      {
        id: 'undercut',
        name: 'Undercut',
        icon: '📉',
        recommendation: 'Reduce welding current and increase travel speed slightly'
      },
      {
        id: 'lackOfFusion',
        name: 'Lack of Fusion',
        icon: '⛓️',
        recommendation: 'Increase heat input and improve joint preparation'
      },
      {
        id: 'spatter',
        name: 'Spatter',
        icon: '✨',
        recommendation: 'Adjust voltage and contact tip distance, clean surface'
      }
    ]
  },

  // Welding Types
  weldingTypes: [
    { value: 'MIG', label: 'MIG (Metal Inert Gas)' },
    { value: 'TIG', label: 'TIG (Tungsten Inert Gas)' },
    { value: 'Stick', label: 'Stick (SMAW)' }
  ],

  // PDF Configuration
  pdf: {
    pageFormat: 'a4',
    orientation: 'portrait',
    margins: 10,
    fileName: (projectName) => `Welding_Report_${projectName}_${Date.now()}.pdf`
  },

  // Validation Rules
  validation: {
    projectName: {
      required: true,
      minLength: 3,
      maxLength: 100
    },
    inspectorName: {
      required: true,
      minLength: 3,
      maxLength: 100
    },
    material: {
      required: true,
      minLength: 2,
      maxLength: 50
    },
    thickness: {
      required: true,
      minValue: 0.1,
      maxValue: 1000
    }
  },

  // Color Scheme
  colors: {
    primary: '#2563eb',
    success: '#10b981',
    danger: '#ef4444',
    warning: '#f59e0b',
    light: '#f3f4f6',
    medium: '#d1d5db',
    dark: '#6b7280'
  },

  // API Endpoints
  api: {
    uploadImage: '/api/upload-image',
    saveReport: '/api/save-report',
    getReport: '/api/reports/:id'
  },

  // Logging
  logging: {
    enabled: true,
    level: 'info', // 'debug', 'info', 'warn', 'error'
    format: 'detailed' // 'simple' or 'detailed'
  },

  // Database (for future expansion)
  database: {
    enabled: false,
    type: 'mongodb', // 'mongodb', 'mysql', 'postgresql'
    connection: {
      host: 'localhost',
      port: 27017,
      database: 'welding_inspector'
    }
  },

  // Email Configuration (for future expansion)
  email: {
    enabled: false,
    service: 'gmail',
    from: 'noreply@weldinginspector.com'
  },

  // Feature Flags
  features: {
    imageUpload: true,
    pdfGeneration: true,
    emailReports: false,
    databaseStorage: false,
    userAuthentication: false,
    reportArchive: false
  }
};

// ============================================
// How to Use This Configuration
// ============================================
// 1. Uncomment the sections you want to customize
// 2. Export this from server.js: const config = require('./config');
// 3. Use config values: config.server.port, config.defects.list, etc.
// 4. Reference in app: app.listen(config.server.port, ...)
