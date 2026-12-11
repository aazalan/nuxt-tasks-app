import {useAuthStore} from "~~/stores/auth";

export default defineNuxtPlugin(nuxtApp => {
    const auth = useAuthStore();
    auth.fetchUser();
});
