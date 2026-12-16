import { React, useState } from 'react';
import { replace, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import LogoutModal from "./LogoutModal";
const baseUrl = import.meta.env.VITE_API_BASE_URL;


const Logout = () => {
    const [isLogoutOpen, setIsLogoutOpen] = useState(false);
    const [error, setError] = useState("");

    const { setAdmin } = useAuth();
    const navigate = useNavigate();


    const handleLogout = async () => {
        try {
            setError("");
            const response = await fetch(`${baseUrl}/api/auth/logout`,
                {
                    method: "POST",
                    credentials: "include",
                }


            );
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Logout failed");
            }

            setAdmin(null);
            setIsLogoutOpen(false);
            navigate("/", { replace: true });


        } catch (error) {
            setError(error.message || "Unable to Logout")

        }
    };


    return (
        <>
            <button
                onClick={() => setIsLogoutOpen(true)}
                className='flex w-full iterms-center gap-3 rounded-lg cursor-pointer px-4 py-3 text-red-400 hover:bg-red-600 hover:text-white transition'> <LogOut size={20} />Logout
            </button>


            {isLogoutOpen && (
                <LogoutModal
                    onCancel={() => setIsLogoutOpen(false)}
                    onConfirm={handleLogout}
                />
            )}
            {error && (
                <p className="mt-2 px-4 text-sm text-red-500">
                    {error}
                </p>
            )}

        </>
    )
}

export default Logout