import { useForm } from "react-hook-form";
import React, { useState } from 'react';
import logo from "../../assets/logo.png"
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
    const navigate = useNavigate();
    const { setAdmin } = useAuth();

    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            setServerError("");
            const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/auth/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify(data),
                });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Login failed");
            }

            setAdmin(result.admin);
            navigate("/admin/dashboard", { replace: true });

        } catch (error) {
            setServerError(error.message || "Unable to connect to the server");
        }
        // await new Promise((resolve) => setTimeout(resolve, 1000));
        // console.log(data);
        // navigate("/admin/dashboard");

    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
            {/* Main Wrapper Box: Splitting Left & Right Sides */}
            <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl md:flex-row">

                {/* LEFT SIDE PANEL: Branding  */}
                <div className="flex flex-col items-center justify-center bg-slate-800 px-8 py-12 text-center md:w-1/2 md:py-20">
                    <div className="flex h-25 w-25 items-center justify-center rounded-full bg-white shadow-md overflow-hidden">
                        <img
                            src={logo}
                            alt="StockFlow Logo"
                            className=" w-30 h-30  "
                        />
                    </div>

                    {/* Main Tagline & Description Text */}
                    <h2 className="mt-8 text-3xl font-extrabold text-white md:text-4xl">
                        Stock Flow
                    </h2>
                    <p className="mt-4 max-w-sm text-sm font-semibold leading-relaxed text-white/80">
                        Smart Inventory & Sales Management System.
                    </p>
                </div>

                {/* RIGHT SIDE PANEL: Interactive Credentials Entry Form */}
                <div className="relative flex flex-col justify-center px-8 py-12 md:w-1/2 md:px-14 md:py-20">


                    {/* Header Title Information */}
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
                            Welcome back!
                        </h2>
                        <p className="mt-2 text-base font-semibold text-slate-800">
                            Login to your account
                        </p>
                    </div>

                    {serverError && (
                        <p className="mt-4 text-center text-sm text-red-500">
                            {serverError}
                        </p>
                    )}

                    {/* Interactive Input Entry Framework Fields */}
                    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">

                        {/* Overlay Bound Border Email Text Input Container */}
                        <div className="relative">
                            <label className="absolute -top-2 left-4 bg-white px-1 text-xs font-medium text-slate-500 z-10">
                                Email
                            </label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^\S+@\S+$/i,
                                        message: "Enter a valid email",
                                    },
                                })}
                                className={`w-full px-4 py-3 border rounded-lg outline-none transition text-sm
                                    ${errors.email
                                        ? "border-red-500 focus:ring-1 focus:ring-red-500"
                                        : "border-slate-400 focus:border-black focus:ring-1 focus:ring-black"
                                    }`}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-xs mt-1 absolute left-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Overlay Bound Border Password Mask Input Container */}
                        <div className="relative">
                            <label className="absolute -top-2 left-4 bg-white px-1 text-xs font-medium text-slate-500 z-10">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: {
                                            value: 6,
                                            message: "Minimum 6 characters required",
                                        },
                                    })}
                                    className={`w-full px-4 py-3 border rounded-lg outline-none transition text-sm
                                        ${errors.password
                                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                                            : "border-slate-400 focus:border-black focus:ring-1 focus:ring-black"
                                        }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-slate-800 focus:outline-none uppercase"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-red-500 text-xs mt-1 absolute left-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>



                        {/* Action Buttons Interface Trigger Box */}
                        <div className="pt-2 text-center">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full cursor-pointer  text-white py-3 rounded-lg font-bold bg-slate-800  "
                            >
                                {isSubmitting ? 'Signing in...' : 'Sign In'}
                            </button>


                        </div>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default Login;
