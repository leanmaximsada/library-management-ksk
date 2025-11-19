const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const Admin = require('../models/Admin');
const { sendPasswordResetCode } = require('../services/telegramService');

const JWT_SECRET = process.env.JWT_SECRET || 'library-secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h';
const PASSWORD_RESET_TTL_MINUTES = Number(process.env.PASSWORD_RESET_TTL_MINUTES || 10);
const normalizePhoneNumber = (value = '') => value.replace(/[\s()+\-\.]/g, '');

const sanitizeAdmin = (adminInstance) => {
  const admin = adminInstance.toJSON();
  delete admin.passwordHash;
  delete admin.resetCodeHash;
  delete admin.resetCodeExpiresAt;
  return admin;
};

const findAdminByIdentifier = async (identifier) => {
  return Admin.findOne({
    where: {
      [Op.or]: [
        { username: identifier },
        { email: identifier },
      ],
    },
  });
};

exports.login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return res.status(400).json({ message: 'Username/email and password are required' });
    }

    const admin = await findAdminByIdentifier(identifier);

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

exports.requestPasswordReset = async (req, res) => {
  try {
    const { identifier, phoneNumber } = req.body;

    if (!identifier || !phoneNumber) {
      return res.status(400).json({ message: 'Identifier and phone number are required' });
    }

    const admin = await findAdminByIdentifier(identifier);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found for provided details' });
    }

    const normalizedStoredPhone = normalizePhoneNumber(admin.phoneNumber || '');
    const normalizedProvidedPhone = normalizePhoneNumber(phoneNumber || '');

    if (!normalizedStoredPhone || normalizedStoredPhone !== normalizedProvidedPhone) {
      return res.status(404).json({ message: 'Admin not found for provided details' });
    }

    if (admin.status !== 'active') {
      return res.status(403).json({ message: 'Account is disabled' });
    }

    if (!admin.telegramChatId && !process.env.TELEGRAM_DEFAULT_CHAT_ID) {
      return res.status(400).json({ message: 'Telegram delivery is not configured for this admin' });
    }

    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
    admin.resetCodeHash = await bcrypt.hash(resetCode, 10);
    admin.resetCodeExpiresAt = new Date(Date.now() + PASSWORD_RESET_TTL_MINUTES * 60 * 1000);
    await admin.save();

    const telegramResult = await sendPasswordResetCode(admin, resetCode, PASSWORD_RESET_TTL_MINUTES);
    if (!telegramResult.delivered) {
      return res.status(500).json({
        message: 'Unable to deliver reset code via Telegram',
        details: telegramResult.reason,
      });
    }

    res.json({
      message: 'Reset code sent via Telegram',
      expiresInMinutes: PASSWORD_RESET_TTL_MINUTES,
    });
  } catch (error) {
    console.error('Password reset request error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { identifier, code, newPassword } = req.body;

    if (!identifier || !code || !newPassword) {
      return res.status(400).json({ message: 'Identifier, code, and new password are required' });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters long' });
    }

    const admin = await findAdminByIdentifier(identifier);

    if (!admin || !admin.resetCodeHash || !admin.resetCodeExpiresAt) {
      return res.status(400).json({ message: 'No active reset request found' });
    }

    if (admin.resetCodeExpiresAt < new Date()) {
      return res.status(400).json({ message: 'Reset code has expired' });
    }

    const isCodeValid = await bcrypt.compare(code, admin.resetCodeHash);
    if (!isCodeValid) {
      return res.status(400).json({ message: 'Invalid reset code' });
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 10);
    admin.resetCodeHash = null;
    admin.resetCodeExpiresAt = null;
    await admin.save();

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    console.error('Password reset error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


