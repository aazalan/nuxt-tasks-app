import {defineStore} from "pinia";
import {supabase} from "~~/db/supabase";

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as any,
        loading: true,
    }),

    actions: {
        async fetchUser() {
            const { data: { user } } = await supabase.auth.getUser();
            this.user = user;
            this.loading = false;
        },

        async signIn(email: string, password: string) {
            const { data, error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) throw error;
            this.user = data.user;
        },

        async signUp(email: string, password: string) {
            const { data, error } = await supabase.auth.signUp({ email, password });
            if (error) throw error;
            this.user = data.user;
        },

        async signOut() {
            await supabase.auth.signOut();
            this.user = null;
        },

    }
})