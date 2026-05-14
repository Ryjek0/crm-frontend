import {Box} from "@mui/material";
import {Outlet} from "react-router-dom";

export default function AuthLayout() {
	return (
		<Box display="flex" justifycontent="center" aliginitems="center" height="100vh">
			<Outlet />
		</Box>
	);
}