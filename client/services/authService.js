import { apiRequest } from './api';

export const authService = {
    register: (userData) =>
        apiRequest("/auth/register", {
            method: "POST",
            body: JSON.stringify(userData)
        }),

    login: (credentials) =>
        apiRequest("/auth/login", {
            method: "POST",
            body: JSON.stringify(credentials)
        }),

    getMe: () =>
        apiRequest("/auth/me"),

    logout: () =>
        apiRequest("/auth/logout", {
            method: "POST"
        })
}