const express = require('express');
const router = express.Router();
// Import the specific functions from your controller
const { register, login } = require('../controllers/authController');

// These logs help you verify the functions are imported correctly in your terminal
console.log('Register handler type:', typeof register); 
console.log('Login handler type:', typeof login);

// Define the POST routes
router.post('/register', register);
router.post('/login', login);

module.exports = router;