import { Router } from 'express';
import { register, listUsers, getUser, updateUser, deleteUser } from '../controllers/usersController.js';
import { validate } from '../middlewares/validate.js';
import { registerSchema, userUpdateSchema, idParamSchema } from '../validations/schemas.js';
import { requireAuth, attachUser, requireAdmin, requireSelfOrAdmin } from '../middlewares/auth.js';

const router = Router();

// Public registration
router.post('/', validate(registerSchema), register);

// Admin list users
router.get('/', requireAuth, attachUser, requireAdmin, listUsers);

// Self or admin get user
router.get('/:id', requireAuth, attachUser, requireSelfOrAdmin, validate(idParamSchema), getUser);

// Self or admin update
router.put('/:id', requireAuth, attachUser, requireSelfOrAdmin, validate(userUpdateSchema), updateUser);

// Self or admin delete
router.delete('/:id', requireAuth, attachUser, requireSelfOrAdmin, validate(idParamSchema), deleteUser);

export default router;
