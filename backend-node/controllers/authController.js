import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../database/schemas.js';
import { config } from '../config/config.js';
import { logAudit } from '../middleware/auth.js';

export const register = async (req, res) => {
  try {
    const { email, password, fullName, role, department, licenseNumber } = req.body;
    if (!email || !password || !fullName) {
      return res.status(400).json({ message: 'Email, password, and full name are required.' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const validRoles = ['DOCTOR', 'HOSPITAL_ADMIN', 'RESEARCHER', 'SYSTEM_ADMIN'];
    const assignedRole = validRoles.includes((role || '').toUpperCase()) ? role.toUpperCase() : 'DOCTOR';

    const user = await User.create({
      email,
      password: hashedPassword,
      fullName,
      role: assignedRole,
      department: department || 'General Medicine',
      licenseNumber: licenseNumber || null,
      isActive: true,
      createdAt: new Date().toISOString()
    });

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      config.JWT_SECRET,
      { expiresIn: config.JWT_EXPIRES_IN }
    );

    await logAudit(req, 'USER_REGISTER', 'AUTH', `New user registered: ${user.email} (${user.role})`);

    const userObj = { ...user };
    delete userObj.password;

    res.status(201).json({
      access_token: token,
      token_type: 'bearer',
      user: userObj
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: 'Account is deactivated. Contact an administrator.' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      config.JWT_SECRET,
      { expiresIn: config.JWT_EXPIRES_IN }
    );

    req.user = user;
    await logAudit(req, 'USER_LOGIN', 'AUTH', `User logged in: ${user.email}`);

    const userObj = { ...user };
    delete userObj.password;

    res.json({
      access_token: token,
      token_type: 'bearer',
      user: userObj
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMe = async (req, res) => {
  const userObj = { ...req.user };
  delete userObj.password;
  res.json(userObj);
};
