import {supabase} from "~~/db/supabase";

export default defineEventHandler(async (event) => {
    const result = await  supabase
        .from('tasks')
        .select();

    if (result.error) {
        throw createError(result);
    }
    return result.data;
});
