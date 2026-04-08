# 🔧 Welding Inspection Report Generator

A professional web application for welding inspectors to create, document, and generate PDF reports for weld inspections.

## 📋 Features

✅ **Responsive Web Design** - Works on desktop, tablet, and mobile devices  
✅ **Weld Image Upload** - Upload and preview weld images  
✅ **Defect Selection** - Select from common welding defects (Crack, Porosity, Undercut, Lack of Fusion, Spatter)  
✅ **Automatic Pass/Fail** - Automatically determines if weld is accepted or rejected  
✅ **Professional PDF Reports** - Generate and download inspection reports with recommendations  
✅ **Form Validation** - Ensures all required information is entered  
✅ **Smart Recommendations** - Provides corrective action recommendations based on defects  

## 🏗️ Project Structure

```
WeldingInspector/
├── public/
│   ├── index.html          # Main HTML form
│   ├── style.css           # Styling and responsive design
│   └── script.js           # Frontend logic and PDF generation
├── uploads/                # Folder for uploaded images (created by server)
├── server.js               # Express.js backend server
├── package.json            # Project dependencies
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher) - Download from [nodejs.org](https://nodejs.org)
- A web browser (Chrome, Firefox, Safari, or Edge)

### Installation & Running

1. **Navigate to the project directory**
   ```bash
   cd WeldingInspector
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   This will install:
   - `express` - Web server framework
   - `multer` - File upload handling
   - `cors` - Cross-origin resource sharing

3. **Start the server**
   ```bash
   npm start
   ```
   
   Or directly run:
   ```bash
   node server.js
   ```

4. **Open in your browser**
   ```
   http://localhost:3000
   ```

5. **Stop the server**
   Press `Ctrl + C` in the terminal

## 📝 How to Use

### 1. **Fill Out Project Information**
   - Enter Project Name
   - Enter Inspector Name
   - Date (automatically filled with today's date)

### 2. **Select Welding Parameters**
   - Choose Welding Type (MIG, TIG, or Stick)
   - Enter Material Type
   - Enter Material Thickness in mm

### 3. **Select Defects (if any)**
   - 🔨 **Crack** - Discontinuity in weld metal
   - 💨 **Porosity** - Gas pockets in weld
   - 📉 **Undercut** - Groove in base metal
   - ⛓️ **Lack of Fusion** - Incomplete fusion between passes
   - ✨ **Spatter** - Metal droplets around weld

   *Leave unchecked if no defects are found*

### 4. **Upload Weld Image**
   - Click the upload area or drag and drop an image
   - Supported formats: PNG, JPG, GIF, WebP
   - Maximum file size: 10MB

### 5. **Generate Report**
   - Click "Generate Report" button
   - The system will:
     - Validate all required fields
     - Upload the image to the server
     - Display the inspection result (Accepted/Rejected)
     - Show recommendations

### 6. **Download PDF**
   - Click "Download PDF" button
   - A professional PDF report will be downloaded with:
     - All inspection details
     - Uploaded weld image
     - Defect list
     - Corrective action recommendations
     - Inspector signature area (can be printed and signed)

## 🧠 Logic & Automatic Determination

### Inspection Result
- **✅ ACCEPTED**: No defects selected
- **❌ REJECTED**: One or more defects selected

### Recommendations by Defect

| Defect | Recommendation |
|--------|--------------|
| **Crack** | Reduce cooling rate and ensure proper preheat temperature |
| **Porosity** | Improve shielding gas flow and check nozzle alignment |
| **Undercut** | Reduce welding current and increase travel speed slightly |
| **Lack of Fusion** | Increase heat input and improve joint preparation |
| **Spatter** | Adjust voltage and contact tip distance, clean surface |

## 🎨 User Interface

The application features:
- **Modern Card-Style Design** - Clean, professional appearance
- **Color-Coded Status** - Green for pass, Red for fail
- **Responsive Layout** - Adapts to all screen sizes
- **Intuitive Forms** - Easy to fill and understand
- **Visual Feedback** - Clear status messages and error handling

### Color Scheme
- **Blue (#2563eb)** - Primary color, headers
- **Green (#10b981)** - Success/Accepted status
- **Red (#ef4444)** - Danger/Rejected status
- **Gray** - Backgrounds and secondary elements

## 📁 API Endpoints

### POST `/api/upload-image`
Upload a weld inspection image

**Request:**
```
Content-Type: multipart/form-data
Body: 
  - image: [File]
```

**Response:**
```json
{
  "filename": "1712000000000-weld.jpg",
  "originalName": "weld.jpg",
  "path": "/uploads/1712000000000-weld.jpg",
  "size": 245000,
  "mimetype": "image/jpeg"
}
```

### POST `/api/save-report`
Save inspection report data (optional database integration)

**Request:**
```json
{
  "projectName": "string",
  "inspectorName": "string",
  "date": "YYYY-MM-DD",
  "weldingType": "string",
  "material": "string",
  "thickness": "number",
  "defects": ["array of strings"],
  "imagePath": "string"
}
```

### GET `/uploads/:filename`
Retrieve uploaded image file

## 🔧 Technical Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox and grid
- **Vanilla JavaScript** - No dependencies required
- **html2pdf.js** - PDF generation in browser

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Multer** - File upload middleware
- **CORS** - Cross-origin resource sharing

## ⚙️ Configuration

### Server Port
Default: `3000`
To change, edit `server.js`:
```javascript
const PORT = 3000; // Change this value
```

### File Upload Limits
Location: `server.js`
```javascript
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
```

### Upload Directory
Location: `server.js`
Default: `./uploads/` folder
Files are stored before being transferred to the frontend

## 🐛 Troubleshooting

### Server won't start
- Check if Node.js is installed: `node --version`
- Check if port 3000 is already in use
- Try a different port

### Image upload fails
- Check file size (max 10MB)
- Ensure file is a valid image (JPG, PNG, GIF, WebP)
- Check browser console for error messages

### PDF not downloading
- Check browser pop-up settings
- Ensure JavaScript is enabled
- Try a different browser

### Page won't load
- Check if server is running
- Verify URL is `http://localhost:3000`
- Try Ctrl+F5 to hard refresh the page

## 📦 Dependencies

All dependencies are in `package.json`:

```json
{
  "express": "^4.18.2",
  "multer": "^1.4.5-lts.1",
  "cors": "^2.8.5"
}
```

## 🔒 Security Notes

- File uploads are validated for image types only
- Maximum file size limit is enforced (10MB)
- Uploaded files should be in a non-publicly-accessible location in production
- Add authentication for production use

## 📈 Future Enhancements

Potential features to add:
- Database integration to store reports
- User authentication and accounts
- Report history and search
- Digital signatures
- Email report delivery
- Multiple language support
- Dark mode theme
- Measurement tools for images
- Integration with welding equipment sensors

## 📄 License

This project is open source and available for educational use.

## 💬 Support

For questions or issues:
1. Check the troubleshooting section above
2. Review the code comments for detailed explanations
3. Check browser console (F12) for error messages

---

**Happy Welding Inspections! 🔧✅**

Version: 1.0  
Last Updated: April 2026
