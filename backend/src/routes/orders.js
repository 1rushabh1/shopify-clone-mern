const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/orderController');

router.post('/create-payment-intent', auth, ctrl.createPaymentIntent);
router.post('/place', auth, ctrl.placeOrder);
router.get('/', auth, async (req,res,next) => {
  if (req.user.role !== "admin") return res.status(403).json({message:'Admin only'});
  next();
}, ctrl.listOrders);

module.exports = router;
