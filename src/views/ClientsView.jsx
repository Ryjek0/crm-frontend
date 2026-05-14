import {
	Box,
	Collapse,
	IconButton,
	Paper,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow, Typography, Grid
} from "@mui/material";
import React from "react";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import {useClients} from "../hooks/useClients.jsx";
import LoadingView from "./LoadingView.jsx";
function Row(props) {
	const [open, setOpen] = React.useState(false);
	const { row } = props;
	return (
		<React.Fragment>
			<TableRow key={row.id}
			          sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
			>
				<TableCell>
					<IconButton
						aria-label="expand row"
						size="small"
						onClick={() => setOpen(!open)}
					>
						{open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
					</IconButton>
				</TableCell>
				<TableCell component="th" scope="row">{row.strName}</TableCell>
				<TableCell component="th" scope="row" align="right">{row.strAddress}</TableCell>
				<TableCell component="th" scope="row" align="right">{row.dateLegitimacy}</TableCell>
				<TableCell component="th" scope="row" align="right">{row.dateProclamation}</TableCell>
			</TableRow>
			<TableRow>
				<TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
					<Collapse in={open} timeout={"auto"} unmountOnExit>
						<Grid container spacing={1}>
							<Grid size={4} sx={{ margin: 0}}>
								<Table size="small" aria-label="dane-podmiotu">
									<TableHead>
										<TableRow>
											<TableCell colSpan={3}>
												<Typography variant="h6" gutterBottom component="div">
													Dane podmiotu
												</Typography>
											</TableCell>
										</TableRow>
									</TableHead>
									<TableBody>
										<TableRow key={row.extendInfo.intNip}>
											<TableCell>NIP</TableCell>
											<TableCell component="th">
												{row.extendInfo.intNip}
											</TableCell>
										</TableRow>
										<TableRow key={row.extendInfo.strEmail}>
											<TableCell>Adres email</TableCell>
											<TableCell>
												{row.extendInfo.strEmail}
											</TableCell>
										</TableRow>
										<TableRow key={row.extendInfo.intPhone}>
											<TableCell>Telefon</TableCell>
											<TableCell>
												{row.extendInfo.intPhone}
											</TableCell>
										</TableRow>
									</TableBody>
								</Table>
							</Grid>
						</Grid>
					</Collapse>
				</TableCell>
			</TableRow>
		</React.Fragment>
	);
}

function ClientsView() {
	const { data, isLoading } = useClients();
	if (isLoading) {
		return (
			<LoadingView />
		);
	}

	return (
			<TableContainer component={Paper}>
				<Table sx={{minWidth: 650}} aria-label="clients table">
					<TableHead>
						<TableRow>
							<TableCell></TableCell>
							<TableCell>Nazwa</TableCell>
							<TableCell align="right">Adres</TableCell>
							<TableCell align="right">Data obwieszczenia</TableCell>
							<TableCell align="right">Data prawomocnosci</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{data.map((row) => (
							<Row key={row.id} row={row} />
						))}
					</TableBody>
				</Table>
			</TableContainer>
	);
}

export default ClientsView;