import api from './request';

export const login = async (email: string, senha: string) => {
    try {
        // http://localhost:5173/api/v1/auth/login -> http://localhost:8080/v1/auth/login
        const response = await api.post("/v1/auth/login", { email, senha });
        const token = response.data;
        localStorage.setItem("token", token);
        return token;
    } catch (error) {
        console.error("Login failed:", error);
        throw error;
    }
}