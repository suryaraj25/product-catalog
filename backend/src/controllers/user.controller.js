
const User = require('../models/user.model.js');
const Product = require('../models/product.model.js'); 
const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};


const registerUser = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        res.status(400);
        throw new Error('Please add all fields: username, email, and password.');
    }

    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400);
        throw new Error('User already exists with this email address.');
    }

    const user = await User.create({
        username,
        email,
        password, 
        wishlist: [] 
    });

    if (user) {
        res.status(201).json({
            _id: user._id,
            username: user.username,
            email: user.email,
            token: generateToken(user._id), 
            wishlist: user.wishlist 
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data received.');
    }
});

const authUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });


    if (user && (await bcrypt.compare(password, user.password))) {
        
        res.json({
            _id: user._id,
            username: user.username,
            email: user.email,
            token: generateToken(user._id),
            wishlist: user.wishlist 
        });
    } else {
        res.status(401); 
        throw new Error('Invalid email or password.');
    }
});




const getWishlist = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).populate('wishlist').select('wishlist');
    if (user) {
        res.json(user.wishlist);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

const addToWishlist = asyncHandler(async (req, res) => {
    const { productId } = req.params;
    const user = await User.findById(req.user._id);

    if (!await Product.findById(productId)) { return res.status(404).json({ message: 'Product not found' }); }

    if (user) {
        if (user.wishlist.includes(productId)) { return res.status(400).json({ message: 'Product already in wishlist' }); }

        user.wishlist.push(productId);
        await user.save();
        res.status(201).json({ message: 'Product added to wishlist', wishlist: user.wishlist });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

const removeFromWishlist = asyncHandler(async (req, res) => {
    const { productId } = req.params;
    const user = await User.findById(req.user._id);

    if (user) {
        const initialLength = user.wishlist.length;
        user.wishlist = user.wishlist.filter(item => item.toString() !== productId);
        
        if (user.wishlist.length === initialLength) { return res.status(404).json({ message: 'Product not found in wishlist' }); }
        
        await user.save();
        res.json({ message: 'Product removed from wishlist', wishlist: user.wishlist });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

module.exports = { getWishlist, addToWishlist, removeFromWishlist, authUser, registerUser };