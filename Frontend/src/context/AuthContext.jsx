import { createContext, useEffect, useState } from "react";

import {
  getCurrentUser,
  loginUser,
  logoutUser,
  signupUser,
  verifyEmailToken,
  resendVerificationEmail,
} from "../services/authService";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        if (active) {
          setLoading(false);
        }

        return;
      }

      try {
        const response = await getCurrentUser();

        if (active) {
          setUser(response.data);
        }
      } catch (error) {
        localStorage.removeItem("token");

        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      active = false;
    };
  }, []);

  const saveAuthenticatedSession = (authData) => {
    if (
      typeof authData?.token !== "string" ||
      !authData.token ||
      !authData.user
    ) {
      throw new Error(
        "The server returned an invalid authentication response.",
      );
    }

    localStorage.setItem("token", authData.token);
    setUser(authData.user);

    return authData.user;
  };

  const signup = async (userData) => {
    const response = await signupUser(userData);
    const signupData = response.data;

    if (signupData?.verificationRequired !== true || !signupData?.email) {
      throw new Error("Unexpected signup response. Please try again.");
    }

    return signupData;
  };

  const verifyEmail = async (token) => {
    const response = await verifyEmailToken(token);

    return saveAuthenticatedSession(response.data);
  };

  const resendVerification = async (email) => {
    const response = await resendVerificationEmail(email);

    return response.data;
  };

  const login = async (credentials) => {
    const response = await loginUser(credentials);

    return saveAuthenticatedSession(response.data);
  };

  const logout = async () => {
    const token = localStorage.getItem("token");

    try {
      if (token) {
        await logoutUser(token);
      }
    } finally {
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    signup,
    verifyEmail,
    resendVerification,
    login,
    logout,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
