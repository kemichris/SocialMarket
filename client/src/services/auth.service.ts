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

interface VerifyEmailData {
  email: string;
  verificationCode: string;
}

interface AuthServiceResponse {
  success: boolean;
  message: string;
}

interface EmailVerificationStatusResponse {
  success: boolean;
  data: {
    emailVerified: boolean;
  };
}

export const verifyEmail = async (
  emailData: VerifyEmailData,
): Promise<AuthServiceResponse> => {
  const { data } = await api.post<AuthServiceResponse>(
    "/auth/verify-email",
    emailData,
  );

  return data;
};

export const resendVerificationCode = async (
  email: string,
): Promise<AuthServiceResponse> => {
  const { data } = await api.post<AuthServiceResponse>(
    "/auth/resend-verification-code",
    { email },
  );

  return data;
};

export const getEmailVerificationStatus = async (
  email: string,
): Promise<EmailVerificationStatusResponse> => {
  const { data } = await api.get<EmailVerificationStatusResponse>(
    "/auth/email-verification-status",
    { params: { email } },
  );

  return data;
};

// export const forgotPassword = async (email) => {
//   const { data } = await api.post("/auth/forgot-password", { email });

//   return data;
// };

// export const verifyResetCode = async (email, code) => {
//   const { data } = await api.post("/auth/verify-reset-code", {
//     email,
//     code,
//   });

//   return data;
// };

// export const resetPassword = async (resetData, resetToken) => {
//   const { data } = await api.put("/auth/reset-password", resetData, {
//     headers: {
//       Authorization: `Bearer ${resetToken}`,
//     },
//   });

//   return data;
// };
