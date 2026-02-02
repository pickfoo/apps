import jwt, { Secret, SignOptions } from 'jsonwebtoken';

const ACCESS_SECRET: Secret = process.env.JWT_ACCESS_SECRET || 'access_secret';
const REFRESH_SECRET: Secret = process.env.JWT_REFRESH_SECRET || 'refresh_secret';
const ACCESS_EXPIRY = (process.env.ACCESS_TOKEN_EXPIRY || '15m') as any;
const REFRESH_EXPIRY = (process.env.REFRESH_TOKEN_EXPIRY || '7d') as any;

export const generateAccessToken = (payload: object): string => {
  return jwt.sign(payload, ACCESS_SECRET, { expiresIn: ACCESS_EXPIRY } as SignOptions);
};

export const generateRefreshToken = (payload: object): string => {
  return jwt.sign(payload, REFRESH_SECRET, { expiresIn: REFRESH_EXPIRY } as SignOptions);
};

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, ACCESS_SECRET);
};

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, REFRESH_SECRET);
};
