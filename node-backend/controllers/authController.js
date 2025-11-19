const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const Admin = require('../models/Admin');

const JWT_SECRET = process.env.JWT_SECRET || 'library-secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h';

const sanitizeAdmin = (adminInstance) => {
  const admin = adminInstance.toJSON();
  delete admin.passwordHash;
  return admin;
};

exports.login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ message: 'Username/email and password are required' });
    }

    const admin = await Admin.findOne({
      where: {
        [Op.or]: [
          { username: identifier },
          { email: identifier },
        ],
      },
    });

    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (admin.status !== 'active') {
      return res.status(403).json({ message: 'Account is disabled' });
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = jwt.sign(
      {
        id: admin.id,
        username: admin.username,
        role: admin.role,
        email: admin.email,
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN },
    );

    res.json({
      token,
      user: sanitizeAdmin(admin),
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


