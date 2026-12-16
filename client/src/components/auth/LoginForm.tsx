import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaKey, FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";


import loginImg from "../../assets/loginImg.png";
import Logo from "../../assets/NumlyVirtual-logo.png"

interface LoginFormProps {
  formData: {
    email: string;
    password: string;
    keepSignedIn: boolean;
  };
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
  loading: boolean;
}

export function LoginForm({ formData, handleChange, handleSubmit, loading } : LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <div className="flex min-h-screen flex-col lg:flex-row">
        {/* Image */}
        <div className="order-1 h-70 w-full lg:order-2 lg:h-screen lg:w-1/2 bg-[#EAF9EC]">
          <img
            src={loginImg}
            alt="numly"
            className="h-full w-full object-contain"
          />
        </div>

        {/* Login Form */}
        <div className="order-2 flex w-full items-center justify-center px-6 py-10 sm:px-10 lg:order-1 lg:w-1/2 lg:px-12">
          <div className="w-full max-w-170">
            {/* Logo */}
            <div className="mb-4 flex justify-center">
              <img
                src={Logo}
                alt="Swift Trans Global"
                className="h-auto w-45 object-contain"
              />
            </div>

            {/* Heading */}
            <div className="mb-4 text-center">

              <p className=" text-muted">
                Log in to your account and start your adventure.
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-base font-semibold"
                >
                  Email <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <FaEnvelope className="absolute left-6 top-1/2 -translate-y-1/2 text-[#172033]" />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter Email"
                    className="h-10 w-full rounded-lg border border-border bg-[#e9f0fc] pl-16 pr-5 text-base text-muted outline-none transition focus:border-[#0184C7] focus:ring-2 focus:ring-[#0184C7]/20"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-base font-semibold text-[#172033]"
                >
                  Password <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <FaKey className="absolute left-6 top-1/2 -translate-y-1/2 text-[#172033]" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    className="h-10 w-full rounded-lg border border-border bg-[#e9f0fc] pl-16 pr-16 text-base text-muted outline-none transition focus:border-[#0184C7] focus:ring-2 focus:ring-[#0184C7]/20"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-sm font-medium text-[#172033]"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Remember / Forgot */}
              <div className="flex items-center justify-between gap-4">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    name="keepSignedIn"
                    checked={formData.keepSignedIn}
                    onChange={handleChange}
                    className="h-3 w-3 rounded border-gray-300 accent-indigo-600"
                  />

                  <span className="text-sm font-medium text-[#172033]">
                    Remember me
                  </span>
                </label>

                <Link
                  to='/forgot-password'
                  className="text-sm font-medium text-[#3f4d61] hover:text-[#0184C7]"

                >
                  Forgot your password?
                </Link>
              </div>

              {/* Enter */}
              <button
                type="submit"
                 disabled={loading}
                className=" w-full py-3 rounded-md px-4 text-sm font-bold transition hover:-translate-y-px bg-black hover:bg-hover text-white"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            {/* Sign up */}
            <p className="mt-8 text-center text-base text-[#536174]">
              Don't have an account?
              <Link
                to='/register'
                className="ml-3 font-bold text-[#3f4d61] hover:text-[#0184C7]"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
