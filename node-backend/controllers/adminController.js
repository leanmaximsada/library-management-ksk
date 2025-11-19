const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

const sanitizeAdmin = (adminInstance) => {
  const admin = adminInstance.toJSON();
  delete admin.passwordHash;
  return admin;
};

exports.getAdmins = async (req, res) => {
  try {
    const admins = await Admin.findAll({
      attributes: { exclude: ['passwordHash'] },
      order: [['createdAt', 'DESC']],
    });

    res.json({ admins });
  } catch (error) {
    console.error('Error fetching admins:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.createAdmin = async (req, res) => {
  try {
    const { username, email, password, role = 'admin', status = 'active' } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Username, email, and password are required' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const admin = await Admin.create({
      username,
      email,
      passwordHash,
      role,
      status,
    });

    res.status(201).json({
      message: 'Admin created successfully',
      admin: sanitizeAdmin(admin),
    });
  } catch (error) {
    console.error('Error creating admin:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Username or email already exists' });
    }
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, password, role, status } = req.body;

    const admin = await Admin.findByPk(id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    if (username) admin.username = username;
    if (email) admin.email = email;
    if (role) admin.role = role;
    if (status) admin.status = status;
    if (password) {
      admin.passwordHash = await bcrypt.hash(password, 10);
    }

    await admin.save();

    res.json({
      message: 'Admin updated successfully',
      admin: sanitizeAdmin(admin),
    });
  } catch (error) {
    console.error('Error updating admin:', error);
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Username or email already exists' });
    }
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    if (Number(id) === req.user?.id) {
      return res.status(400).json({ message: 'You cannot delete the currently logged in admin' });
    }

    const admin = await Admin.findByPk(id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    await admin.destroy();
    res.json({ message: 'Admin deleted successfully' });
  } catch (error) {
    console.error('Error deleting admin:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};


