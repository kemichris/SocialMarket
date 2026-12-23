import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { RegisterForm } from "../../components/auth/RegisterForm";
import { register } from "../../services/auth.service";
export function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        username: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await register(formData);
            if (res?.success) {
                toast.success(res?.message || 'Registration successful');
                const email = res?.data?.email;
                if (email) {
                    setTimeout(() => {
                        navigate(`/verify-email?email=${encodeURIComponent(email)}`);
                    }, 3000);
                }
            }
            else {
                toast.error(res?.message || 'Registration failed.');
            }
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                const message = error.response?.data?.message;
                toast.error(message || "Registration failed. Please try again.");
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
      <title>Numly Virtual | Register</title>
      <RegisterForm formData={formData} handleChange={handleChange} handleSubmit={handleSubmit} loading={loading}/>
    </>);
}
