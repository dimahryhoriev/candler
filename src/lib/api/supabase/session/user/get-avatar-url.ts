'use server'

import { createSupabaseServerClient } from "../../clients/server-client";
import { getUser } from "./get-user";

export async function getAvatarUrl(): Promise<string | null> {
    const supabase = await createSupabaseServerClient();
    const user = await getUser();

    if (!user?.id) return null;

    const { data, error } = await supabase
        .from("profiles")
        .select("avatar_url")
        .eq("id", user.id)
        .maybeSingle();

    if (error) return null;
    return data?.avatar_url ?? null;
}
