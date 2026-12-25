'use server'

import { createSupabaseServerClient } from "../../clients/server-client";

export async function fetchAvatarUrl(): Promise<string | null> {
    const supabase = await createSupabaseServerClient();
    const {
        data: { user },
        error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user?.id) return null;

    const { data, error } = await supabase
        .from("profiles")
        .select("avatar_url")
        .eq("id", user.id)
        .maybeSingle();

    if (error) {
        console.error("Failed to fetch avatar_url:", error.message);
        return null;
    }

    const url = data?.avatar_url;
    return url ?? null;
}
