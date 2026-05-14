import {Button, TextField} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {useAuthStore} from "../stores/authStore.jsx";
import {useState} from "react";

export default function LoginView() {
	const navigate = useNavigate();
	const loginAction = useAuthStore(s => s.login);
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState(null)

	async function handleLogin(e) {
		e.preventDefault();
		try{
			await loginAction(username, password);
			navigate("/");
		} catch (e) {
			setError(e);
		}
	}
	return (
			<form onSubmit={handleLogin}>
				{error && <p>{error}</p>}
				<div>
					<TextField inputMode={"text"} id="login" variant="outlined" label="Login" name={"login"}
							   onChange={e => setUsername(e.target.value)}
							   value={username}
					/>
				</div>
				<div>
					<TextField inputMode={"text"} id="password" variant="outlined" label="Password" type={"password"} name={"password"}
							   onChange={e => setPassword(e.target.value)}
							   value={password}
					/>
				</div>
				<Button variant="outlined" type={"submit"}>Zaloguj</Button>
			</form>
	);
}