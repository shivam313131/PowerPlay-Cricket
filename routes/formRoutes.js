const express = require('express');
const router = express.Router();
const {
    submitContactForm,
    subscribeNewsletter
} = require('../controllers/formController');

router.post('/submit', submitContactForm);
router.post('/subscribe', subscribeNewsletter);

module.exports = router;
