const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/productController');

router.get('/', ctrl.listProducts);
router.get('/:id', ctrl.getProduct);
router.post('/', auth, async (req,res,next) => {
  if (req.user.role !== "admin") return res.status(403).json({message:'Admin only'});
  next();
}, ctrl.createProduct);
router.put('/:id', auth, async (req,res,next) => {
  if (req.user.role !== "admin") return res.status(403).json({message:'Admin only'});
  next();
}, ctrl.updateProduct);
router.delete('/:id', auth, async (req,res,next) => {
  if (req.user.role !== "admin") return res.status(403).json({message:'Admin only'});
  next();
}, ctrl.deleteProduct);

module.exports = router;
