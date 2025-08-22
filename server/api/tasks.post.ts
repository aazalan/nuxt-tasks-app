import {supabase} from "~~/db/supabase";

export default defineEventHandler(async (event) => {
    const body = await readBody(event);

    const result = await  supabase
        .from('tasks')
        .insert({
            title: body.title,
            description: body.description,
        })
        .select();
    if (result.error) {
        throw createError(result.error);
    }
    return result.data.at(-1);
});
