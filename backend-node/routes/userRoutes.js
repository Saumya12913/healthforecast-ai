import express from 'express';
import { listUsers, createUser, updateUser, deleteUser } from '../controllers/userController.js';
import { authenticate, requireRoles } from '../middleware/auth.js';

const router = express.Router();
router.use(authenticate);
router.use(requireRoles('SYSTEM_ADMIN'));

router.get('/', listUsers);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;
