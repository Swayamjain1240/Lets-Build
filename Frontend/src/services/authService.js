import api from "./api.js";

export const signupUser = async (userData) => {
  const response = await api.post("/auth/signup", userData);

  return response.data;
};

export const verifyEmailToken = async (token) => {
  const response = await api.post("/auth/verify-email", { token });

  return response.data;
};

export const resendVerificationEmail = async (email) => {
  const response = await api.post("/auth/resend-verification", { email });

  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);

  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};

export const logoutUser = async (token) => {
  const response = await api.post("/auth/logout", null, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
