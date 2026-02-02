import { Router } from 'express';
import {
  manageRestaurant,
  getMyRestaurant,
  getAllRestaurants,
  getRestaurantById,
  updateRestaurantStatus
} from '../controllers/restaurant.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = Router();

// Vendor Routes
router.post('/manage', authenticate, manageRestaurant);
router.get('/me', authenticate, getMyRestaurant);

// Admin Routes
router.get('/', authenticate, authorize(['ADMIN']), getAllRestaurants);
router.get('/:id', authenticate, authorize(['ADMIN']), getRestaurantById);
router.patch('/:id/status', authenticate, authorize(['ADMIN']), updateRestaurantStatus);

export default router;
