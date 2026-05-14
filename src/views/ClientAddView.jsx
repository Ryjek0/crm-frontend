import {Button, TextField} from "@mui/material";
import {useState} from "react";
import {useCreateClient} from "../hooks/useClients.jsx";
import {useNavigate} from "react-router-dom";
const needData = {
	text:["name","address","email"],
	number:["nip","phone"]
};
function ClientAddView() {
	const navigate = useNavigate();
	const [data, addData] = useState({});
	const  addClient = useCreateClient();
	const save = async function(e) {
		e.preventDefault();
		await addClient.mutateAsync(data);
		navigate('/clients');
	}
	const handleChange = (e) => {
		const { name, value } = e.target;
		addData(prevState => ({
			...prevState,
			[name]: value
		}))
	}
	return (
		<form onSubmit={save}>
			{needData.text.map((type) => (
				<TextField inputMode={"text"} id={type} variant="outlined" label={type} type={"text"} name={type}
						   onChange={handleChange}
						   value={data[type]}
				/>
			))}
			{needData.number.map((type) => (
				<TextField inputMode={"numeric"} id={type} variant="outlined" label={type} type={"text"} name={type}
						   onChange={handleChange}
						   value={data[type]}
				/>
			))}

			<Button variant="outlined" type={"submit"} disabled={addClient.isPending}>
				{addClient.isPending ? 'Dodawanie...' : 'Dodaj'}
			</Button>
		</form>
	);
}

export default ClientAddView;