import {Navigate} from "react-router-dom";
import {useAuthStore} from "../stores/authStore.jsx";

export default function ProtectedRoute({children}) {
	const token = useAuthStore(s => s.token);
	let isAuth = false;
	if (token) {
		isAuth = true;
	}

	if (!isAuth) {
		return <Navigate to={"/login"} />;
	}

	return children;
};