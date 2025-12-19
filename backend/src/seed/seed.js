const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
(async ()=>{
  try{
    await connectDB();
    const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@example.com';
    const existing = await User.findOne({ email: adminEmail });
    if(!existing){
      const bcrypt = require('bcryptjs');
      const hashed = await bcrypt.hash(process.env.SEED_ADMIN_PASS||'Admin123!', 10);
      await User.create({ name:'Admin', email:adminEmail, password:hashed, isAdmin:true });
      console.log('Admin user created:', adminEmail);
    } else console.log('Admin exists');
    const count = await Product.countDocuments();
    if(count===0){
      await Product.create([
        { title:'Red T-Shirt', description:'Cotton tee', price:499, category:'Apparel', images:[], stock:100, slug:'red-t-shirt' },
        { title:'Blue Jeans', description:'Denim', price:999, category:'Apparel', images:[], stock:50, slug:'blue-jeans' },
        { title:'Wireless Headphones', description:'Bluetooth', price:1999, category:'Electronics', images:[], stock:30, slug:'headphones' },
        { title:'Smart Phone', description:'touch screen', price:11999, category:'Electronics', images:[], stock:30, slug:'mobile' }
      ]);
      console.log('Sample products created');
    } else console.log('Products exist');
    process.exit();
  }catch(e){
    console.error(e);
    process.exit(1);
  }
})();
