
const express = require('express');
const router = express.Router();
const { 
    getWishlist, 
    addToWishlist, 
    removeFromWishlist, 
    authUser, 
    registerUser
} = require('../controllers/user.controller.js');

const { protect } = require('../middleware/auth.middleware.js'); 

router.post('/login', authUser);
router.post('/register', registerUser);

router.route('/wishlist').get(protect, getWishlist);
router.route('/wishlist/:productId').post(protect, addToWishlist).delete(protect, removeFromWishlist);

module.exports = router;