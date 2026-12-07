"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "@/services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check whether the user is already logged in
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await authService.getMe();
                setUser(response.user);
            } catch (error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);


    // Function to handle user login
    const login = async (email, password) => {
        const response = await authService.login({
            email,
            password
        });
        setUser(response.user);
        return response.user;
    };

    // Function to handle user register
    const register = async (name, email, password) => {
        const response = await authService.register({
            name,
            email,
            password
        });
        setUser(response.user);
        return response.user;
    }

    // Function to handle user logout
    const logout = async () => {
        await authService.logout();
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    )
}


export function useAuth(){
    const context = useContext(AuthContext);
    if(!context){
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
