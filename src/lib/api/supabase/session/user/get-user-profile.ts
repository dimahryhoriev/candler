'use server'

import { createSupabaseServerClient } from "../../clients/server-client";

export async function getUserProfile(
    userId?: string | null,
) {
    if (!userId) return null;

    const supabase = await createSupabaseServerClient();

    const { data, error } = await supabase
        .from("profiles")
        .select("id, username, name, avatar_url")
        .eq("id", userId)
        .maybeSingle();

    if (error) {
        console.error("Failed to get user profile:", error.message);
        return null;
    }

    return data;
}
