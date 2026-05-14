import {Box, Drawer, List, ListItem, ListItemButton, ListItemText} from "@mui/material";
import {Link, Outlet} from "react-router-dom";
const drawerWidth = 240;
function BaseDrawer() {
	return (
		<Drawer
			variant={"permanent"}
			sx={{
				width: drawerWidth,
				flexShrink: 0,
				"& .MuiDrawer-paper": {
					width: drawerWidth,
					boxSizing: "border-box",
				},
			}}
		>
			<List>
				<ListItem>
					<ListItemButton component={Link} to={"/"}>
						<ListItemText primary={"Dashboard"} />
					</ListItemButton>
				</ListItem>
				<ListItem>
					<ListItemButton component={Link} to={"/reports"}>
						<ListItemText primary={"Reports"} />
					</ListItemButton>
				</ListItem>
				<ListItem>
					<ListItemButton component={Link} to={"/clients"}>
						<ListItemText primary={"Clients"} />
					</ListItemButton>
				</ListItem>
				<ListItem>
					<ListItemButton component={Link} to={"/clients/add"}>
						<ListItemText primary={"Add client"} />
					</ListItemButton>
				</ListItem>
			</List>
		</Drawer>
	);
}
export default function DashboardLayout(){
	return (
		<Box display="flex">
			<BaseDrawer />
			<Box flex={1} component={"main"}
				sx={{
					flexGrow: 1,
					ml: `${drawerWidth}px`
				}}
			>
				<Box p={3}>
					<Outlet />
				</Box>
			</Box>
		</Box>
	);
}