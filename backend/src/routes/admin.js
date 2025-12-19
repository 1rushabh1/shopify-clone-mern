const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Product = require('../models/Product');

router.get('/dashboard', auth, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin only" });
  }

  const countProducts = await Product.countDocuments();
  res.json({ products: countProducts });
});

module.exports = router;
