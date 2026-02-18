const express = require('express');
const path = require('path');
const app = express();

// 1. הגדרות תצוגה וקבצים סטטיים
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// 2. מפענחי גוף הבקשה - חייבים להיות לפני הראוטים!
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// 3. ייבוא וחיבור הראוטר המרכזי
// ודאי שהתיקייה אכן נקראת routs והקובץ הוא restaurants.js
const restaurantRoutes = require('./routs/restaurants'); 

// שינוי כאן: הוספנו '/' כדי להבטיח שהניתובים יתחילו מהשורש
app.use('/', restaurantRoutes);

// 4. הגדרת הפורט והרצת השרת
const PORT = 8080;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});