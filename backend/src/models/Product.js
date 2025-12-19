const mongoose = require('mongoose');
const slugify = require("slugify");

const variantSchema = new mongoose.Schema({
  name: String,
  price: Number,
  stock: Number
});

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: String,
  images: [
      {
    url: String,
    public_id: String,
    alt: String
  }
  ],
  variants: [variantSchema],
  stock: { type: Number, default: 0 },
  slug: { type: String, unique: true }
}, { timestamps: true });

productSchema.pre("save", function (next) {
  if (!this.slug) {
    this.slug =
      slugify(this.title, { lower: true }) + "-" + Date.now();
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
