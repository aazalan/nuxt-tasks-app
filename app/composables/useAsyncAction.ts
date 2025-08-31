import type {NuxtError} from "#app";

export const useAsyncAction = () => {
    const errorMessage = ref('');
    const loading = ref(false);

    const doAction = async (action: Function) => {
        loading.value = true;
        try {
            errorMessage.value = '';
            return await action();
        } catch (e) {
            errorMessage.value = e.message;
        }
        loading.value = true;
    };

    return { loading, errorMessage, doAction };
}
