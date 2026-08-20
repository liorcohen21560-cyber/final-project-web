require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const session = require('express-session'); // Import express-session for session management
const path = require('path');
const mongoose = require('mongoose');

const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');

const app = express();
// ROTEM1: מאפשר להריץ את השרת על פורט שנקבע מבחוץ דרך משתנה סביבה PORT, כדי שלא נהיה נעולים דווקא על 3000 וכדי שנוכל להפעיל את הפרויקט על 3010 בזמן ההדגמה.
const PORT = process.env.PORT || 3000;

// Parse incoming JSON requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ROTEM2: טיפול מינימלי בקלט JSON שבור. אם לקוח שולח גוף בקשה לא תקין, השרת מחזיר 400 מסודר במקום לקרוס או להחזיר שגיאה כללית.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ success: false, message: 'Invalid JSON body.' });
  }
  next(err);
});

// Configure session middleware
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

// Routes (mounted before static so protected pages are intercepted first)
app.use(authRoutes);
app.use(postRoutes);

// Serve static files from the project root (html, css, javascript, elements)
// ROTEM28: עטיפה של אפליקציית ה-main הסטטית ב-REST API - הקבצים מוגשים מהשורש של הפרויקט (במקום מתיקיית public של הפתרון המקורי), כי קבצי ה-HTML/CSS/JS של main יושבים בשורש.
app.use(express.static(__dirname));

// The login page is the default entry point
// ROTEM28: נתיב ברירת מחדל שפותח את דף ההתחברות של main, כך שאם לא מגדירים משתמש/סיסמה - נכנסים למערכת מההתחלה.
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'instagram_login.html'));
});

// Connect to MongoDB and start the server
// ROTEM3: מגביל את זמן ההמתנה לחיבור MongoDB כדי שבמקרה של בעיית חיבור השרת ייכשל בצורה ברורה ומהירה יחסית, במקום להיתקע הרבה זמן ללא תגובה.
mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
  .then(() => {
    console.log('Successfully connected to MongoDB');
    app.listen(PORT, () => console.log(`Server is running at http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error('Database connection error:', error);
  });