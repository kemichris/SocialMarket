
import { useState } from 'react';
import type { ChangeEvent, SubmitEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { LoginForm } from '../../components/auth/LoginForm';
import { login } from '../../services/auth.service';

export function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    keepSignedIn: false,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await login(formData);

      const token = res?.data?.accessToken;
      const role = res?.data?.user?.role;
      const username = res?.data?.user?.username;
      const profileImage = res?.data?.user?.profileImage;

      if (!token) return;

      localStorage.setItem('token', token);

      if (role) {
        localStorage.setItem('role', role);
      }

      if (username) {
        localStorage.setItem('username', username);
      }

      if (profileImage) {
        localStorage.setItem('profileImage', profileImage);
      }

      toast.success('Login successful!');
      navigate('/admin');

    } catch {
      // Your service layer already handles login errors.
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <title>Numly Virtual | Login</title>

      <LoginForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        loading={loading}
      />
    </>
  );
}
