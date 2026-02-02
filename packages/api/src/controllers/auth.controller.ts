import { Request, Response } from 'express';
import User from '../models/User';
import Otp from '../models/Otp';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { UserRole } from '@pickfoo/shared-types';

export const requestOtp = async (req: Request, res: Response) => {
  try {
    const { mobileNumber } = req.body;
    
    if (!mobileNumber) {
      return res.status(400).json({ message: 'Mobile number is required' });
    }

    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Save OTP to DB
    await Otp.findOneAndUpdate(
      { mobileNumber },
      { otp, createdAt: new Date() },
      { upsert: true, new: true }
    );

    // In a real app, send SMS here. For now, log to console.
    console.log(`OTP for ${mobileNumber}: ${otp}`);

    res.status(200).json({ message: 'OTP sent successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyOtp = async (req: Request, res: Response) => {
  try {
    const { mobileNumber, otp, role } = req.body;

    if (!mobileNumber || !otp || !role) {
      return res.status(400).json({ message: 'Mobile number, OTP, and role are required' });
    }

    // Check OTP
    const otpRecord = await Otp.findOne({ mobileNumber, otp });
    if (!otpRecord) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    // Admin Check
    const isAdmin = mobileNumber === process.env.ADMIN_MOBILE;
    const finalRole: UserRole = isAdmin ? 'ADMIN' : role;

    // Find or Create User
    let user = await User.findOne({ mobileNumber });
    
    if (!user) {
      user = await User.create({
        mobileNumber,
        role: finalRole,
        isVerified: true,
        status: 'ACTIVE'
      });
    } else {
      // Update role if it's a new login to a different app type? 
      // Actually, usually users have fixed roles, but here we might want to allow 
      // the same mobile number to be different things or just check.
      // For simplicity, let's just update verification status.
      user.isVerified = true;
      await user.save();
    }

    // Generate Tokens
    const payload = { id: user._id, role: user.role, mobileNumber: user.mobileNumber };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Save refresh token
    user.refreshToken = refreshToken;
    await user.save();

    // Delete OTP record
    await Otp.deleteOne({ _id: otpRecord._id });

    res.status(200).json({
      user: {
        id: user._id,
        mobileNumber: user.mobileNumber,
        username: user.username,
        role: user.role,
        status: user.status,
        isVerified: user.isVerified,
        avatar: user.avatar,
        createdAt: (user as any).createdAt,
        updatedAt: (user as any).updatedAt
      },
      accessToken,
      refreshToken
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const handleRefreshToken = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({ message: 'Refresh token required' });
    }

    const decoded: any = verifyRefreshToken(refreshToken);
    const user = await User.findById(decoded.id);

    if (!user || user.refreshToken !== refreshToken) {
      return res.status(403).json({ message: 'Invalid refresh token' });
    }

    const payload = { id: user._id, role: user.role, mobileNumber: user.mobileNumber };
    const newAccessToken = generateAccessToken(payload);
    const newRefreshToken = generateRefreshToken(payload);

    user.refreshToken = newRefreshToken;
    await user.save();

    res.status(200).json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    });
  } catch (error: any) {
    res.status(403).json({ message: 'Invalid or expired refresh token' });
  }
};
