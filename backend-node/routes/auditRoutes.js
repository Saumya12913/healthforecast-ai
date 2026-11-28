import express from 'express';
import { listAuditLogs, listNotifications, markNotificationRead } from '../controllers/auditController.js';
import { authenticate, requireRoles } from '../middleware/auth.js';

const router = express.Router();
router.use(authenticate);

router.get('/audit-logs', requireRoles('SYSTEM_ADMIN'), listAuditLogs);
router.get('/notifications', listNotifications);
router.put('/notifications/:id/read', markNotificationRead);

export default router;
