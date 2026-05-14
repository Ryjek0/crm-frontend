import {Box, Grid, Stack} from "@mui/material";
import Row from "./reports/Row.jsx";
import {useReports} from "../hooks/useReports.jsx";
import LoadingView from "./LoadingView.jsx";
import React from "react";
function ReportsView() {
	const {data,isLoading} = useReports(6);

	console.log("all", data);
	if (isLoading) {
		return (
			<LoadingView />
		);
	}
	let groups = {
		1:[],
		2:[],
		3:[]
	};
	data.forEach((report) => {
		groups[report.statusTodo].push(report);
	});
	return (
		<Grid container spacing={2} >
			<Grid size={4}><Row title={"Do zrobienia"} rows={groups[1]} key="todo" rowid="1"/></Grid>
			<Grid size={4}><Row title={"W trakcie"} rows={groups[2]} key="doing" rowid="2"/></Grid>
			<Grid size={4}><Row title={"Zrobione"} rows={groups[3]} key="done" rowid="3"/></Grid>
		</Grid>
	);
}

export default ReportsView;