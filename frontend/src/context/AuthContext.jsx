import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);

    //check whether admin is already logged in
    const checkAuth = async () => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_BASE_URL}/api/auth/me`,
                {
                    method: "GET",
                    credentials: "include",
                });

            if (!response.ok) {
                setAdmin(null);
                return;
            }

            const result = await response.json();
            setAdmin(result.admin);
        }
        catch (error) {
            console.error("Authentication check failed:", error);
            setAdmin(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    return (
        <AuthContext.Provider value={{ admin, setAdmin, loading, checkAuth }}>
            {children}
        </AuthContext.Provider>
    );

};


//custom hook to access authetication context
export const useAuth = () => {
    return useContext(AuthContext);
}