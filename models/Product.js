const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: { // Replaced 'name' with 'title' as per requirement, though frontend used 'name' previously. We'll map it in controller/frontend if needed.
        type: String,
        required: [true, 'Please add a product title']
    },
    category: {
        type: String,
        required: [true, 'Please add a category']
    },
    brand: {
        type: String,
        required: [true, 'Please add a brand']
    },
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },
    oldPrice: {
        type: Number
    },
    description: {
        type: String
    },
    image: {
        type: String,
        required: [true, 'Please add an image URL']
    },
    stock: {
        type: String,
        default: 'In Stock'
    },
    rating: {
        type: Number,
        default: 0
    },
    reviews: {
        type: Number,
        default: 0
    },
    featured: {
        type: Boolean,
        default: false
    },
    badge: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
