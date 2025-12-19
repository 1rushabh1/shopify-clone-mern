const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Admin = require('../models/Admin');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'User exists' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    const userToken = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token : userToken, user: { id: user._id, name: user.name, email: user.email, role: "user"}});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check admin first
    let account = await Admin.findOne({ email }).select("+password");
    let role = "admin";

    // 2️⃣ If not admin, check user
    if (!account) {
      account = await User.findOne({ email }).select("+password");
      role = "user";
    }

    // 3️⃣ If neither found
    if (!account) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // 4️⃣ Compare password
    const isMatch = await bcrypt.compare(password, account.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // 5️⃣ Create token
    const token = jwt.sign(
      { id: account._id, role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 6️⃣ Send response
    res.json({
      token,
      user: {
        id: account._id,
        email: account.email,
        role,
      },
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};






