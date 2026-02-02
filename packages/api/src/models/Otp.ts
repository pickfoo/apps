import mongoose, { Schema, Document } from 'mongoose';

export interface IOtp extends Document {
  mobileNumber: string;
  otp: string;
  createdAt: Date;
}

const OtpSchema: Schema = new Schema({
  mobileNumber: { type: String, required: true },
  otp: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, index: { expires: 300 } } // Expires in 5 minutes
});

export default mongoose.model<IOtp>('Otp', OtpSchema);
