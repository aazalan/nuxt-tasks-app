import {useAuthStore} from "~~/stores/auth";

export default defineNuxtRouteMiddleware((to, from) => {
    const auth = useAuthStore();
    if (auth.loading) return;

    if (!auth.user && to.path !== '/login' && to.path !== '/register') {
        return navigateTo('/login');
    }
});