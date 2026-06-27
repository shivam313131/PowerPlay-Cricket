const ContactMessage = require('../models/ContactMessage');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');

// @desc    Submit contact form
// @route   POST /api/forms/submit
// @access  Public
const submitContactForm = async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Please add all required fields' });
        }

        const newMessage = await ContactMessage.create({
            name,
            email,
            phone,
            message
        });

        res.status(201).json({ message: 'Message submitted successfully', data: newMessage });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Subscribe to newsletter
// @route   POST /api/forms/subscribe
// @access  Public
const subscribeNewsletter = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: 'Please provide an email' });
        }

        const existingSubscriber = await NewsletterSubscriber.findOne({ email });

        if (existingSubscriber) {
            return res.status(400).json({ message: 'Email already subscribed' });
        }

        const subscriber = await NewsletterSubscriber.create({ email });

        res.status(201).json({ message: 'Subscribed successfully', data: subscriber });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    submitContactForm,
    subscribeNewsletter
};
