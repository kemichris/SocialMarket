import api from "../utils/axios";

export const register = async (formData: Record<string, unknown>) => {
  const { data } = await api.post("/auth/register", formData);
  return data;
};

export const login = async (formData: Record<string, unknown>) => {
  const { data } = await api.post("/auth/login", formData);
  return data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};

export const verifyEmail = async (emailData: {
  email: string;
  verificationCode: string;
}) => {
  const { data } = await api.post("/auth/verify-email", emailData);
  return data;
};

export const resendVerificationCode = async (email: string) => {
  const { data } = await api.post("/auth/resend-verification-code", { email });
  return data;
};

export const getEmailVerificationStatus = async (email: string) => {
  const { data } = await api.get("/auth/email-verification-status", {
    params: { email },
  });
  return data;
};

export const forgotPassword = async (email: string) => {
  const { data } = await api.post("/auth/forgot-password", { email });
  return data;
};

export const verifyResetCode = async (email: string, code: string) => {
  const { data } = await api.post("/auth/verify-reset-code", {
    email,
    code,
  });
  return data;
};

export const resetPassword = async (
  resetData: {
    password: string;
    confirmPassword: string;
  },
  resetToken: string,
) => {
  const { data } = await api.put("/auth/reset-password", resetData, {
    headers: {
      Authorization: `Bearer ${resetToken}`,
    },
  });

  return data;
};
