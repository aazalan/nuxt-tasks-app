import {supabase} from "~~/db/supabase";

export default defineEventHandler(async (event) => {
    const id  = event.context.params?.id;

    const result = await  supabase
        .from('tasks')
        .select()
        .eq('id', id);

    if (result.error) {
        throw createError(result);
    }
    return result.data.at(-1);
});