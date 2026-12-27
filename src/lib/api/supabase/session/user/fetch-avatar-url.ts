'use server'

import { createSupabaseServerClient } from "../../clients/server-client";

export async function fetchAvatarUrl(
    userId?: string | null,
): Promise<string | null> {
    if (!userId) return null;

    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
        .from("profiles")
        .select("avatar_url")
        .eq("id", userId)
        .maybeSingle();

    if (error) {
        console.error("Failed to fetch avatar_url:", error.message);
        return null;
    }

    const url = data?.avatar_url;
    return url ?? null;
}
