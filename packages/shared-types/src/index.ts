export type UserRole = 'CONSUMER' | 'VENDOR' | 'DELIVERY' | 'ADMIN';
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';

export interface User {
  id: string;
  mobileNumber: string;
  username?: string;
  role: UserRole;
  status: UserStatus;
  isVerified: boolean;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface OtpRequest {
  mobileNumber: string;
}

export interface OtpVerifyRequest {
  mobileNumber: string;
  otp: string;
  role: UserRole;
}

export interface Restaurant {
  id: string;
  ownerId: string;
  name: string;
  address: string;
  rating: number;
  image: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  restaurantId: string;
  items: OrderItem[];
  total: number;
  status: 'PENDING' | 'PREPARING' | 'ON_THE_WAY' | 'DELIVERED' | 'CANCELLED';
  createdAt: string;
}

export interface OrderItem {
  menuItemId: string;
  quantity: number;
  price: number;
}
