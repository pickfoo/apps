import { Router } from 'express';
import { requestOtp, verifyOtp, handleRefreshToken } from '../controllers/auth.controller';

const router = Router();

router.post('/request-otp', requestOtp);
router.post('/verify-otp', verifyOtp);
router.post('/refresh-token', handleRefreshToken);

export default router;
