import React from 'react'
import { useState } from "react";
import { useForm } from "react-hook-form";
import PageHeader from '../../components/common/Pageheader';
import { CircleUserRound, X } from 'lucide-react';



const Profile = () => {
    const [isEditOpen, setIsEditOpen] = useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm({
        defaultValues: {
            fullName: "Admin User",
            email: "admin@stockflow.com",
            phone: "+91 0000000000",
            password: "mypassword"
        }
    });

    const onSubmit = (data) => {
        console.log(data);

        setIsEditOpen(false);
    };
    return (
        <div className="mb-6" >
            <PageHeader title="Profile" description="Manage your account information and settings." />
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm mt-6 p-6 max-w-6xl mx-auto ml-2">
                <div className='flex p-4 border-b border-gray-300 mx-4'>
                    <CircleUserRound className='text-blue-300 ' size={70} />
                    <div className='ml-4'>
                        <h2 className='font-bold text-xl mb-2'>Admin Name</h2>
                        <p className='text-sm font-medium text-gray-600 mb-2'>admin@stockflow.com</p>
                        <p className="inline-flex rounded-full px-3 py-1 text-xs font-semibold bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20">Administrator</p>
                    </div>
                    <div className='ml-auto'>
                        <button
                            onClick={() => setIsEditOpen(true)}
                            className='bg-blue-500 text-white rounded-xl  text-sm font-medium px-3 py-1'>Edit profile</button>
                    </div>

                </div>
                <div className='flex p-4 border-b border-gray-300 mx-4 text-sm font-medium '>
                    <p className='text-gray-600 w-36 shrink-0'>Full Name</p>
                    <p>Admin User</p>
                </div>
                <div className='flex p-4 border-b border-gray-300 mx-4 text-sm font-medium '>
                    <p className='text-gray-600 w-36 shrink-0'>Email Address</p>
                    <p>admin@stockflow.com</p>
                </div>
                <div className='flex p-4 border-b border-gray-300 mx-4 text-sm font-medium '>
                    <p className='text-gray-600 w-36 shrink-0'>Phone Number</p>
                    <p>+91 0000000000</p>
                </div>
                <div className='flex p-4 border-b border-gray-300 mx-4 text-sm font-medium '>
                    <p className='text-gray-600 w-36 shrink-0'>Password</p>
                    <p>************</p>
                </div>
                <div className='flex p-4  mx-4 text-sm font-medium mb-3 '>
                    <p className='text-gray-600 w-36 shrink-0'>Role</p>
                    <p>Administrator</p>
                </div>

            </div>

            {isEditOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

                    <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">

                        {/* Modal Header */}
                        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">

                            <div>
                                <h2 className="text-lg font-semibold text-gray-800">
                                    Edit Profile
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Update your profile information
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsEditOpen(false)}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                <X size={20} />
                            </button>

                        </div>

                        {/* Form */}
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="p-6"
                        >

                            {/* Full Name */}
                            <div className="mb-4">

                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    {...register("fullName", {
                                        required: "Full name is required"
                                    })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                />

                                {errors.fullName && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.fullName.message}
                                    </p>
                                )}

                            </div>

                            {/* Email */}
                            <div className="mb-4">

                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    {...register("email", {
                                        required: "Email is required"
                                    })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                />

                                {errors.email && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.email.message}
                                    </p>
                                )}

                            </div>

                            {/* Phone */}
                            <div className="mb-4">

                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Phone Number
                                </label>

                                <input
                                    type="tel"
                                    {...register("phone", {
                                        required: "Phone number is required"
                                    })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                />

                                {errors.phone && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.phone.message}
                                    </p>
                                )}

                            </div>
                            {/* Password */}
                            <div className="mb-4">

                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Password
                                </label>
                                <input
                                    type="text"
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: {
                                            value: 8,
                                            message: "Password must be at least 8 characters"
                                        }
                                    })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-indigo-500"
                                />

                                {errors.password && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.password.message}
                                    </p>
                                )}

                            </div>

                            {/* Buttons */}
                            <div className="flex justify-end gap-3 pt-4">

                                <button
                                    type="button"
                                    onClick={() => setIsEditOpen(false)}
                                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white hover:bg-blue-600 disabled:opacity-50"
                                >
                                    {isSubmitting ? "Saving..." : "Save Changes"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}
        </div>
    )
}

export default Profile