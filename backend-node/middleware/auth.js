import jwt from 'jsonwebtoken';
import { config } from '../config/config.js';
import { User, AuditLog } from '../database/schemas.js';

export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required. No token provided.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, config.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) {
      return res.status(401).json({ message: 'Invalid token or inactive user account.' });
    }
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Session expired or invalid token.' });
  }
};

export const requireRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required.' });
    }
    const userRole = (req.user.role || '').toUpperCase();
    const upperAllowed = allowedRoles.map(r => r.toUpperCase());

    if (upperAllowed.includes(userRole) || userRole === 'SYSTEM_ADMIN') {
      return next();
    }

    return res.status(403).json({
      message: `Access denied. Role '${userRole}' is not authorized to access this resource.`
    });
  };
};

export const anonymizePatient = (patient) => {
  const p = { ...(patient.toObject ? patient.toObject() : patient) };
  const idStr = String(p._id || '');
  const numericSeed = idStr.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);

  return {
    ...p,
    firstName: 'De-identified',
    lastName: `Subject #${(numericSeed % 9000 + 1000)}`,
    patientNbr: `ANON-${(numericSeed * 73) % 100000}`,
    contactNumber: '[PROTECTED BY IRB/HIPAA]',
    emergencyContact: '[PROTECTED BY IRB/HIPAA]',
    isAnonymized: true
  };
};

export const logAudit = async (req, action, resource, details = '') => {
  try {
    await AuditLog.create({
      userId: req.user ? String(req.user._id) : null,
      userEmail: req.user ? req.user.email : 'anonymous',
      userRole: req.user ? req.user.role : 'SYSTEM',
      action,
      resource,
      ipAddress: req.ip || req.connection?.remoteAddress || '127.0.0.1',
      details,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('Audit log error:', err.message);
  }
};
