import { Router } from 'express';
import { getFavorites, addFavorite, removeFavorite } from './favorites.controller';
import { authenticate } from '../../middleware/auth';

export const favoriteRouter = Router();

favoriteRouter.get('/', authenticate, getFavorites);
favoriteRouter.post('/:propertyId', authenticate, addFavorite);
favoriteRouter.delete('/:propertyId', authenticate, removeFavorite);
