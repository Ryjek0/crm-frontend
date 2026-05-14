import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {api} from "../lib/apiClient.ts";

export function useClients() {
	return useQuery({
		queryKey: ["clients"],
		queryFn: () => api.get('/clients').then(r => r.data),
	})
}

export function useCreateClient() {
	const qc = useQueryClient();
	return useMutation({
		mutationFn:(data) => api.post('/clients/add', data).then(r => r.data),
		onSuccess:()=>{
			qc.invalidateQueries({queryKey: ['clients']});
		}
	})
}