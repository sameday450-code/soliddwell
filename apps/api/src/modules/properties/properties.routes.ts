import { Router } from 'express';
import {
  getProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} from './properties.controller';
import { authenticate, authorize, optionalAuth } from '../../middleware/auth';
import { validate } from '../../middleware/validate';
import { createPropertySchema, updatePropertySchema, propertyFilterSchema } from '@soliddwell/shared';

export const propertyRouter = Router();

propertyRouter.get('/', optionalAuth, validate(propertyFilterSchema, 'query'), getProperties);
propertyRouter.get('/:id', optionalAuth, getPropertyById);
propertyRouter.post('/', authenticate, authorize('PROPERTY_OWNER', 'SUPER_ADMIN'), validate(createPropertySchema), createProperty);
propertyRouter.patch('/:id', authenticate, authorize('PROPERTY_OWNER', 'SUPER_ADMIN'), validate(updatePropertySchema), updateProperty);
propertyRouter.delete('/:id', authenticate, authorize('PROPERTY_OWNER', 'SUPER_ADMIN'), deleteProperty);
