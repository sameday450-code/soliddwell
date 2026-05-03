import { Router } from 'express';
import {
  getDashboardStats,
  getAllUsers,
  suspendUser,
  activateUser,
  getAllProperties,
  approveProperty,
  getAuditLogs,
  getReportedListings,
  resolveReport,
} from './admin.controller';
import { authenticate, authorize } from '../../middleware/auth';

export const adminRouter = Router();

adminRouter.use(authenticate, authorize('SUPER_ADMIN'));

adminRouter.get('/dashboard', getDashboardStats);
adminRouter.get('/users', getAllUsers);
adminRouter.patch('/users/:id/suspend', suspendUser);
adminRouter.patch('/users/:id/activate', activateUser);
adminRouter.get('/properties', getAllProperties);
adminRouter.patch('/properties/:id/approve', approveProperty);
adminRouter.get('/audit-logs', getAuditLogs);
adminRouter.get('/reports', getReportedListings);
adminRouter.patch('/reports/:id/resolve', resolveReport);
