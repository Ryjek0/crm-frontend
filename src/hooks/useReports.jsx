import {useQuery, useQueryClient} from "@tanstack/react-query";
import {api} from "../lib/apiClient.ts";

export function useReports(monthId) {
	const qc = useQueryClient();
	return useQuery({
		queryKey:['reports',monthId],
		queryFn: async () => {
			const response = await api.get(`/reports/${monthId}`);
			const reportsAll = response.data;
			// for (const groupKey in reportsGroups) {
			// 	reportsGroups[groupKey].reports.forEach(report => {
			// 		qc.setQueryData(['reports', 'report', report.id], report);
			// 	});
			// }

			return reportsAll;
		},
	})
}