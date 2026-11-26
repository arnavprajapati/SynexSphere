import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import toast from 'react-hot-toast';

export type UserRole = 'citizen' | 'university' | 'industry' | 'government' | 'faculty' | 'student';

export interface User {
  _id: string;
  name: string;
  email: string;
  username?: string;
  usernameLower?: string;
  role?: UserRole;
  institutionName?: string;
  department?: string;
  designation?: string;
  phone?: string;
  aisheCode?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface VerifyResponse {
  message: string;
  isNewUser: boolean;
  user: User;
  token: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuth: boolean;
  loading: boolean;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  fetchUser: () => Promise<User | null>;
  sendOtp: (email: string) => Promise<{ success: boolean; message: string }>;
  verifyOtp: (email: string, otp: string) => Promise<{ success: boolean; data?: VerifyResponse; error?: string }>;
  updateRole: (role: UserRole, registrationData?: Record<string, unknown>) => Promise<{ success: boolean; message?: string }>;
  updateProfile: (profileData: Partial<User>) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  getDashboardPath: (role?: UserRole | null) => string;
}

const AUTH_BASE = (import.meta.env.VITE_AUTH_SERVICE_URL as string) || 'http://localhost:8000';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const getDashboardPath = (role?: UserRole | null): string => {
  switch (role) {
    case 'government':
      return '/government/dashboard';
    case 'university':
      return '/university/dashboard';
    case 'industry':
      return '/industry/dashboard';
    case 'faculty':
    case 'student':
      return '/team/dashboard';
    case 'citizen':
      return '/citizen/dashboard';
    default:
      return '/signup';
  }
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => Cookies.get('token') || null);
  const [loading, setLoading] = useState<boolean>(true);

  const isAuth = Boolean(token && user);

  // ── Fetch Authenticated User Profile (/api/v1/me) ──────
  const fetchUser = useCallback(async (): Promise<User | null> => {
    const savedToken = Cookies.get('token');
    if (!savedToken) {
      setUser(null);
      setToken(null);
      setLoading(false);
      return null;
    }

    try {
      const { data } = await axios.get(`${AUTH_BASE}/api/v1/me`, {
        headers: {
          Authorization: `Bearer ${savedToken}`,
        },
      });

      setUser(data);
      setToken(savedToken);
      if (data?.role) {
        Cookies.set('role', data.role, { expires: 15, path: '/' });
      }
      return data;
    } catch (error: any) {
      console.error('Failed to fetch user profile:', error);
      // If token is invalid or expired, clear cookies
      if (error?.response?.status === 401) {
        Cookies.remove('token');
        Cookies.remove('role');
        setUser(null);
        setToken(null);
      }
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Send OTP to Email (/api/v1/login) ───────────────────
  const sendOtp = async (email: string) => {
    try {
      const { data } = await axios.post(`${AUTH_BASE}/api/v1/login`, {
        email: email.trim(),
      });
      return { success: true, message: data.message || 'OTP sent successfully' };
    } catch (err: any) {
      const message = err?.response?.data?.message || 'Failed to send OTP. Please try again.';
      return { success: false, message };
    }
  };

  // ── Verify 6-digit OTP (/api/v1/verify) ────────────────
  const verifyOtp = async (email: string, otp: string) => {
    try {
      const { data } = await axios.post<VerifyResponse>(`${AUTH_BASE}/api/v1/verify`, {
        email: email.trim(),
        otp,
      });

      const { token: jwtToken, user: authUser } = data;

      Cookies.set('token', jwtToken, { expires: 15, path: '/' });
      setToken(jwtToken);
      setUser(authUser);

      if (authUser?.role) {
        Cookies.set('role', authUser.role, { expires: 15, path: '/' });
      }

      return { success: true, data };
    } catch (err: any) {
      const errorMsg = err?.response?.data?.message || 'Invalid or expired OTP';
      return { success: false, error: errorMsg };
    }
  };

  // ── Set User Role (/api/v1/role/set) ───────────────────
  const updateRole = async (role: UserRole, registrationData?: Record<string, unknown>) => {
    const currentToken = token || Cookies.get('token');
    if (!currentToken) {
      return { success: false, message: 'Please login first' };
    }

    try {
      const { data } = await axios.post(
        `${AUTH_BASE}/api/v1/role/set`,
        { role, ...registrationData },
        {
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
        }
      );

      if (data.token) {
        Cookies.set('token', data.token, { expires: 15, path: '/' });
        setToken(data.token);
      }

      if (data.user) {
        setUser(data.user);
      } else {
        setUser((prev) => (prev ? { ...prev, role } : null));
      }

      Cookies.set('role', role, { expires: 15, path: '/' });
      return { success: true, message: data.message || 'Role registered successfully!' };
    } catch (err: any) {
      const errorMsg = err?.response?.data?.message || 'Failed to set role';
      return { success: false, message: errorMsg };
    }
  };

  // ── Logout ──────────────────────────────────────────────
  const updateProfile = async (
    profileData: Partial<User>
  ): Promise<{ success: boolean; message?: string }> => {
    const currentToken = token || Cookies.get('token');
    if (!currentToken) {
      return { success: false, message: 'Authentication required' };
    }

    try {
      const { data } = await axios.post(
        `${AUTH_BASE}/api/v1/update/user`,
        profileData,
        {
          headers: {
            Authorization: `Bearer ${currentToken}`,
          },
        }
      );

      if (data.token) {
        Cookies.set('token', data.token, { expires: 15, path: '/' });
        setToken(data.token);
      }

      if (data.user) {
        setUser(data.user);
      } else {
        setUser((prev) => (prev ? { ...prev, ...profileData } : null));
      }

      return { success: true, message: data.message || 'Institutional profile saved successfully!' };
    } catch (err: any) {
      const errorMsg = err?.response?.data?.message || 'Failed to update profile';
      return { success: false, message: errorMsg };
    }
  };

  const logout = () => {
    Cookies.remove('token');
    Cookies.remove('role');
    setUser(null);
    setToken(null);
    toast.success('Logged out successfully');
  };

  // Initial authentication check on load
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuth,
        loading,
        setUser,
        fetchUser,
        sendOtp,
        verifyOtp,
        updateRole,
        updateProfile,
        logout,
        getDashboardPath,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
