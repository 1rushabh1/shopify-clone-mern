const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  title: String,
  price: Number,
  qty: Number,
  variant: String
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [itemSchema],
  shippingAddress: Object,
  total: Number,
  paymentIntentId: String,
  paid: { type: Boolean, default: false },
  status: { type: String, default: 'processing' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
