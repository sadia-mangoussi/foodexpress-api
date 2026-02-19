import { Router } from 'express';
import { createMenu, listMenus, getMenu, updateMenu, deleteMenu } from '../controllers/menusController.js';
import { validate } from '../middlewares/validate.js';
import { menuCreateSchema, menuUpdateSchema, idParamSchema, paginationSortSchema } from '../validations/schemas.js';
import { requireAuth, attachUser, requireAdmin } from '../middlewares/auth.js';

const router = Router();

// Public read
router.get('/', validate(paginationSortSchema), listMenus);
router.get('/:id', validate(idParamSchema), getMenu);

// Admin write
router.post('/', requireAuth, attachUser, requireAdmin, validate(menuCreateSchema), createMenu);
router.put('/:id', requireAuth, attachUser, requireAdmin, validate(menuUpdateSchema), updateMenu);
router.delete('/:id', requireAuth, attachUser, requireAdmin, validate(idParamSchema), deleteMenu);

export default router;
