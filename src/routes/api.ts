import express from 'express';
import authRoutes from './auth';
import usersRoutes from './users';
import insurancePlansRoutes from './insurancePlans';
import documentsRoutes from './documents';

const router = express.Router();

// Route specific sub-routes
router.use('/auth', authRoutes);
router.use('/users', usersRoutes);
router.use('/insurance-plans', insurancePlansRoutes);
router.use('/documents', documentsRoutes);

export default router;