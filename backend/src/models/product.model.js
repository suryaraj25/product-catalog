const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    rating: { type: Number, default: 0 },
    stockStatus: { type: String, enum: ['In Stock', 'Out of Stock','Low Stock'], default: 'In Stock' },
    image: { type: String }
}, {
    timestamps: true
});

module.exports = mongoose.model('Product', productSchema);