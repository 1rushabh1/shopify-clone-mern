const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');
const Product = require('../models/Product');

function calculateAmount(items) {
  let total = 0;
  for (const it of items) {
    total += it.price * it.qty;
  }
  return Math.round(total * 100);
}

exports.createPaymentIntent = async (req, res) => {
  try {
    const { items } = req.body;
    const amount = calculateAmount(items);
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: process.env.CURRENCY || 'inr',
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.placeOrder = async (req, res) => {
  try {
    const { items, shipping, total, paymentIntentId } = req.body;
    const order = await Order.create({
      user: req.user.id,
      items,
      shippingAddress: shipping,
      total,
      paymentIntentId,
      paid: true
    });
    for (const it of items) {
      if (it.product) {
        await Product.findByIdAndUpdate(it.product, { $inc: { stock: -it.qty } });
      }
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.listOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'name email').sort('-createdAt');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
