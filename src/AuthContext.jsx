import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        // Initialize from localStorage if available
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem('isAuthenticated') === 'true';
    });

    const login = async (userData) => {
        try {
            // In a real app, you would validate credentials with a backend here
            setUser({
                username: userData.username,
                role: userData.role
            });
            setIsAuthenticated(true);
            // Store auth state in localStorage for persistence
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('user', JSON.stringify(userData));
            return Promise.resolve();
        } catch (error) {
            console.error('Login error:', error);
            return Promise.reject(error);
        }
    };
    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        // Clear auth state from localStorage
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('user');
    };
    const value = {
        user,
        isAuthenticated,
        login,
        logout
    };
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}; 