import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../../context/useAuth";

function RequireAdmin() {
    const { isLoggedIn, isAdmin, isLoading } = useAuth();

    if (isLoading) {
        return <p>読み込み中...</p>;
    }

    if (!isLoggedIn || !isAdmin) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default RequireAdmin;
