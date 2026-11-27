import axios, { type AxiosInstance } from 'axios';

const api: AxiosInstance = axios.create({
    baseURL: '/api', // Replace with your API base URL
    headers: {
        "Content-Type": "application/json",
    }
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token'); // Retrieve the token from local storage
        if (token) {
            config.headers.Authorization = `Bearer ${token}`; // Add the token to the Authorization header
        }
        return config;
    },
    (error) => {
        // Handle request error here
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response) => {
        // Handle successful response here
        return response;
    },
    (error) => {
        // Handle response error here
        if (error.response && error.response.status === 401) {
            // Handle unauthorized error, e.g., redirect to login page
            console.error('Unauthorized access - redirecting to login.');
            window.location.href = '/login'; // Redirect to login page
        }
        return Promise.reject(error);
    });

export default api;