import mongoose, { Schema, Document } from 'mongoose';
import { UserRole, UserStatus } from '@pickfoo/shared-types';

export interface IUser extends Document {
  mobileNumber: string;
  username?: string;
  role: UserRole;
  status: UserStatus;
  isVerified: boolean;
  avatar?: string;
  refreshToken?: string;
}

const UserSchema: Schema = new Schema(
  {
    mobileNumber: { type: String, required: true, unique: true },
    username: { type: String },
    role: { 
      type: String, 
      enum: ['CONSUMER', 'VENDOR', 'DELIVERY', 'ADMIN'], 
      default: 'CONSUMER' 
    },
    status: { 
      type: String, 
      enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED'], 
      default: 'ACTIVE' 
    },
    isVerified: { type: Boolean, default: false },
    avatar: { type: String },
    refreshToken: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);
