import DashboardView from "../views/DashboardView.jsx";
import {api} from "../lib/apiClient.ts";
import {useAuthStore} from "../stores/authStore.jsx";

async function MakeLogin(formData) {
	const username = formData.get("login");
	const password = formData.get("password");

	const {data} = await api.post('/auth/login', {username, password});
	return data;
}

export default MakeLogin;