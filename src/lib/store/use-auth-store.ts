import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'USER' | 'OWNER' | 'ADMIN' | 'user' | 'owner' | 'admin';
export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  password?: string;
  isVerified?: boolean;
  verificationStatus?: VerificationStatus;
  idProofUrl?: string;
  idProofType?: 'Aadhar' | 'PAN';
}

export type HallStatus = 'pending' | 'approved' | 'rejected';

export interface Hall {
  id: string;
  ownerId: string;
  name: string;
  location: string;
  capacity: number;
  price: number;
  description: string;
  amenities: string[];
  images: string[];
  status: HallStatus;
  rating: number;
  reviews: number;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

const setAuthCookies = (token: string | null, role: string | null, isVerified: boolean | null) => {
  if (typeof document === 'undefined') return;
  if (token && role) {
    document.cookie = `auth-token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
    document.cookie = `user-role=${role}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
    document.cookie = `user-verified=${isVerified ? 'true' : 'false'}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
    localStorage.setItem('auth-token', token);
  } else {
    document.cookie = `auth-token=; path=/; max-age=0`;
    document.cookie = `user-role=; path=/; max-age=0`;
    document.cookie = `user-verified=; path=/; max-age=0`;
    localStorage.removeItem('auth-token');
  }
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      setAuth: (user, token) => {
        const { password, ...userWithoutPassword } = user;
        set({ user: userWithoutPassword as User, token, isAuthenticated: true });
        setAuthCookies(token, user.role, !!user.isVerified);
      },
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
        setAuthCookies(null, null, null);
      },
    }),
    { name: 'auth-storage' }
  )
);

// Reusable auth helpers
export const getUser = () => useAuthStore.getState().user;
export const isOwner = () => useAuthStore.getState().user?.role === 'owner';
export const isUser = () => useAuthStore.getState().user?.role === 'user';
export const isAdmin = () => useAuthStore.getState().user?.role === 'admin';

