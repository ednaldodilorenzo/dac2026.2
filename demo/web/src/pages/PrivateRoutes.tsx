import { Navigate, Outlet } from "react-router";

export default function PrivateRoutes() {
    const token = localStorage.getItem("token");
    console.log("Token:", token); // Log the token value for debugging

    return token ? <Outlet /> : <Navigate to={"/"} replace />;
}