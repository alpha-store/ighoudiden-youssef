# ⚡ Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Server
```bash
npm start
```

You'll see:
```
╔════════════════════════════════════════════════════╗
║ Welding Inspection Report Generator              ║
║ Server running at http://localhost:3000          ║
╚════════════════════════════════════════════════════╝
```

### Step 3: Open in Browser
Go to: **http://localhost:3000**

---

## 📝 Fill Out the Form

1. **Project Info**
   - Project Name
   - Inspector Name
   - Date (auto-filled)

2. **Welding Parameters**
   - Welding Type (MIG/TIG/Stick)
   - Material Type
   - Thickness (mm)

3. **Select Defects** (if any)
   - Check the defects you found
   - Leave unchecked = Pass ✅
   - Any checked = Fail ❌

4. **Upload Image**
   - Drag & drop or click to upload
   - JPG, PNG, GIF, or WebP
   - Max 10MB

5. **Generate & Download**
   - Click "Generate Report"
   - Click "Download PDF" to save

---

## 🛑 Stop the Server

Press **Ctrl + C** in the terminal

---

## 📂 Project Structure

```
WeldingInspector/
├── public/
│   ├── index.html      ← Web form
│   ├── style.css       ← Styling
│   └── script.js       ← Logic
├── uploads/            ← Image storage
├── server.js           ← Backend
├── package.json        ← Dependencies
└── README.md           ← Full documentation
```

---

## 🔗 Useful Links

- **Server**: http://localhost:3000
- **API Upload**: POST http://localhost:3000/api/upload-image
- **Uploads Folder**: `./uploads/`

---

## ✅ Common Tasks

| Task | Command |
|------|---------|
| Install dependencies | `npm install` |
| Start server | `npm start` |
| Stop server | `Ctrl + C` |
| View logs | Check terminal |
| Clear uploads | Delete files in `./uploads/` |

---

## 💡 Tips

- The date field is automatically set to today
- No defects found = ✅ Accepted
- Any defects = ❌ Rejected
- PDF includes uploaded image and recommendations
- Form validates all required fields
- Image upload is optional but recommended

---

**Need help?** See README.md for detailed documentation.
