import React from "react";
import { X, LogOut } from "lucide-react";

const LogoutModal = ({ onCancel, onConfirm }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-sm rounded-xl bg-white shadow-xl">

                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Logout
                    </h2>

                    <button
                        type="button"
                        onClick={onCancel}
                        className="text-gray-500 hover:text-gray-700"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="px-5 py-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-full bg-red-50 p-3">
                            <LogOut className="text-red-500" size={22} />
                        </div>

                        <p className="text-sm text-gray-600">
                            Are you sure you want to logout?
                        </p>
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 border-t border-gray-200 px-5 py-4">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>

            </div>
        </div>
    );
};

export default LogoutModal;