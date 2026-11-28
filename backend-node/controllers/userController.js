import bcrypt from 'bcryptjs';
import { User } from '../database/schemas.js';
import { logAudit } from '../middleware/auth.js';

export const listUsers = async (req, res) => {
  try {
    const users = await User.find({});
    const safeUsers = users.map(u => {
      const copy = { ...u };
      delete copy.password;
      return copy;
    });
    res.json(safeUsers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const { email, password, fullName, role, department, licenseNumber } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password || 'Temporary@123', 10);
    const user = await User.create({
      email,
      password: hashedPassword,
      fullName,
      role: (role || 'DOCTOR').toUpperCase(),
      department: department || 'General Medicine',
      licenseNumber: licenseNumber || null,
      isActive: true
    });

    await logAudit(req, 'CREATE_USER', 'USERS', `Created user ${user.email} (${user.role})`);
    const copy = { ...user };
    delete copy.password;
    res.status(201).json(copy);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, department, licenseNumber, role, isActive } = req.body;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const updateFields = {};
    if (fullName !== undefined) updateFields.fullName = fullName;
    if (department !== undefined) updateFields.department = department;
    if (licenseNumber !== undefined) updateFields.licenseNumber = licenseNumber;
    if (role !== undefined) updateFields.role = role.toUpperCase();
    if (isActive !== undefined) updateFields.isActive = isActive;

    const updated = await User.findByIdAndUpdate(id, updateFields);
    await logAudit(req, 'UPDATE_USER', 'USERS', `Updated user ${user.email}`);

    const copy = { ...updated };
    delete copy.password;
    res.json(copy);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (String(req.user._id) === String(id)) {
      return res.status(400).json({ message: 'Cannot delete your own account.' });
    }
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    await User.findByIdAndDelete(id);
    await logAudit(req, 'DELETE_USER', 'USERS', `Deleted user ${user.email}`);
    res.json({ message: 'User deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
