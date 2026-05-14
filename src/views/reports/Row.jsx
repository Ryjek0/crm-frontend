import {Paper, Typography} from "@mui/material";
import Item from "./Item.jsx";

function Row(prop) {
	const { title, rows, rowid } = prop;
	return (
		<Paper elevation={3} sx={{ p:1 }}>
			<Typography variant="h5" gutterBottom component="div">{title}</Typography>
			{rows.map((row) => (
				<Item row={row} key={row.id} rowid={rowid}/>
			))}
		</Paper>
	);
}

export default Row;