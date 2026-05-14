import { persist } from 'zustand/middleware'
import {api} from "../lib/apiClient.ts";
import {create} from "zustand";

export const useAuthStore = create()(
	persist(
		(set) => ({
			token: null,
			login: async (username, password) => {
				const { data } = await api.post('/auth/login', {username, password})
				set({token: data.token})
				localStorage.setItem("token", data.token);
			},
			logout: () => {
				set({token: null});
				localStorage.removeItem("token");
			}
		}),
		{name: 'auth-storage'}
	)
)