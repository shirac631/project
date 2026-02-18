const express = require('express');
const router = express.Router();
const multer = require('multer');

const upload = multer({ dest: 'uploads/' }); 

// ייבוא הקונטרולרים
const reservationController = require("../controllers/reservation.js");
const userController = require("../controllers/login.js");
const contactController = require("../controllers/contactUs.js");
const clubController = require("../controllers/clubMember.js");
const jobsController = require("../controllers/jobs.js");
const registerController = require("../controllers/register.js");

// --- GET Routes ---

router.get('/', (req, res) => res.render('index'));
router.get('/menu', (req, res) => res.render('menu'));
router.get('/reservation', (req, res) => res.render('reservation'));
router.get('/contact_us', (req, res) => res.render('contact_us'));
router.get('/login', (req, res) => res.render('login'));
router.get('/club', (req, res) => res.render('club'));
router.get('/jobs', (req, res) => res.render('jobs'));
router.get('/register', registerController.getRegisterPage);


// --- POST Routes ---

router.post('/save_res', (req, res, next) => {
    if (!req.body.phone) {
        return res.redirect('/login?msg=' + encodeURIComponent('נא להתחבר למערכת כדי להזמין מקום'));
    }
    reservationController.save_res(req, res, next);
});

router.post('/register', registerController.postRegister);
router.post('/save_user', userController.save_user);
router.post('/save_contact', contactController.save_contact);
router.post('/save_club', clubController.save_club);
router.post('/save_job_application', upload.single('cv_file'), jobsController.save_job_application);


router.use((req, res) => res.status(404).render('page_not_found'));

module.exports = router;