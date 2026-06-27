const express = require('express');
const router = express.Router();
const {
    addOrderItems,
    getOrderById,
    updateOrderStatus,
    getOrders
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

// Note: addOrderItems can be public or we can require protect but user allows guest checkout. We will leave it public but pass req.user if token exists (handled in middleware optionally, but let's just make it public and handle inside)
// Actually, to read req.user we need protect, but we don't want to block unauthenticated users. 
// For now, we will leave it unprotected, and the controller doesn't strictly require req.user.

router.route('/')
    .post(addOrderItems)
    .get(protect, admin, getOrders);

router.route('/:id')
    .get(protect, getOrderById);

router.route('/:id/status')
    .put(protect, admin, updateOrderStatus);

module.exports = router;
