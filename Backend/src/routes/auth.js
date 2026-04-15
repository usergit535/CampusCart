import express from 'express';
const router = express.Router();

// 1. Point to the specific index.js file
import auth from '../controllers/auth/index.js';

// 2. Add .js extensions to these specific files
import UpdateProfile from '../controllers/auth/updateProfile.js';
import ForgotPassword from '../controllers/auth/forgotPassword.js';

// 3. Add .js extension to your helper
import { verifyAccessToken } from '../helpers/jwt.js';

router.post('/register', auth.Register);
router.post('/login', auth.Login);
router.post('/refresh_token', auth.RefreshToken);
router.post('/logout', auth.Logout);
router.get('/me', verifyAccessToken, auth.Me);

// ── New Routes ──
router.put('/update-profile', verifyAccessToken, UpdateProfile);
router.post('/forgot-password', ForgotPassword);

export default router;