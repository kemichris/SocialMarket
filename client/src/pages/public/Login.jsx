import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { LoginForm } from "../../components/auth/LoginForm";
import { login } from "../../services/auth.service";
import { setCsrfToken } from "../../utils/axios";
export function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        keepSignedIn: false,
    });
    const [loading, setLoading] = useState(false);
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await login(formData);
            const csrfToken = res?.data?.csrfToken;
            const role = res?.data?.user?.role;
            const username = res?.data?.user?.username;
            const email = res?.data?.user?.email;
            if (!csrfToken) {
                toast.error("Login failed. Invalid server response.");
                return;
            }
            // Store CSRF token in memory.
            setCsrfToken(csrfToken);
            // Store non-sensitive user information.
            if (role)
                localStorage.setItem("role", role);
            if (username)
                localStorage.setItem("username", username);
            if (email)
                localStorage.setItem("email", email);
            toast.success("Login successful!");
            navigate("/dashboard");
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                const message = error.response?.data?.message;
                toast.error(message || "Login failed. Please try again.");
            }
            else {
                toast.error("Something went wrong. Please try again.");
            }
        }
        finally {
            setLoading(false);
        }
    };
    return (<>
      <title>Numly Virtual | Login</title>

      <LoginForm formData={formData} handleChange={handleChange} handleSubmit={handleSubmit} loading={loading}/>
    </>);
}
