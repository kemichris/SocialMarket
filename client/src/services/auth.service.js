import api, { setCsrfToken } from "../utils/axios";
export const register = async (formData) => {
    const { data } = await api.post("/auth/register", formData);
    return data;
};
export const login = async (formData) => {
    const { data } = await api.post("/auth/login", formData);
    return data;
};
export const logout = async () => {
    try {
        const { data } = await api.post("/auth/logout");
        return data;
    }
    finally {
        setCsrfToken(null);
        localStorage.removeItem("role");
        localStorage.removeItem("username");
    }
};
export const verifyEmail = async (emailData) => {
    const { data } = await api.post("/auth/verify-email", emailData);
    return data;
};
export const resendVerificationCode = async (email) => {
    const { data } = await api.post("/auth/resend-verification-code", { email });
    return data;
};
export const getEmailVerificationStatus = async (email) => {
    const { data } = await api.get("/auth/email-verification-status", {
        params: { email },
    });
    return data;
};
export const forgotPassword = async (email) => {
    const { data } = await api.post("/auth/forgot-password", { email });
    return data;
};
export const verifyResetCode = async (email, code) => {
    const { data } = await api.post("/auth/verify-reset-code", {
        email,
        code,
    });
    return data;
};
export const resetPassword = async (newPassword, resetToken) => {
    const { data } = await api.put("/auth/reset-password", { newPassword }, {
        headers: {
            Authorization: `Bearer ${resetToken}`,
        },
    });
    return data;
};
