import { Router } from 'express';
import { createRestaurant, listRestaurants, getRestaurant, updateRestaurant, deleteRestaurant } from '../controllers/restaurantsController.js';
import { validate } from '../middlewares/validate.js';
import { restaurantCreateSchema, restaurantUpdateSchema, idParamSchema, paginationSortSchema } from '../validations/schemas.js';
import { requireAuth, attachUser, requireAdmin } from '../middlewares/auth.js';

const router = Router();

// Public read
router.get('/', validate(paginationSortSchema), listRestaurants);
router.get('/:id', validate(idParamSchema), getRestaurant);

// Admin write
router.post('/', requireAuth, attachUser, requireAdmin, validate(restaurantCreateSchema), createRestaurant);
router.put('/:id', requireAuth, attachUser, requireAdmin, validate(restaurantUpdateSchema), updateRestaurant);
router.delete('/:id', requireAuth, attachUser, requireAdmin, validate(idParamSchema), deleteRestaurant);

export default router;
