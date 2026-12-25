'use client'

import { preloadImage } from "@/lib/img/preload-image";
import { createSupabaseBrowserClient } from "../../clients/browser-client";

const MAX_FILE_SIZE = 3 * 1024 * 1024;

const ALLOWED_MIME_TYPES = new Map<string, string>([
    ["image/jpeg", "jpg"],
    ["image/png", "png"],
    ["image/webp", "webp"],
]);

export async function uploadAvatar(
    file: File,
) {
    if (!file || file.size === 0) {
        throw new Error("No file selected");
    }

    if (file.size > MAX_FILE_SIZE) {
        throw new Error("File is too large (max 3 MB)");
    }

    const ext = ALLOWED_MIME_TYPES.get(file.type);
    if (!ext) {
        throw new Error("Only JPG, PNG, and WebP are allowed");
    }

    const supabase = createSupabaseBrowserClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user?.id) {
        throw new Error("User is not authorized");
    }

    const filePath = `${user.id}/avatar.${ext}`;

    const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, {
            upsert: true,
            contentType: file.type,
        });

    if (uploadError) {
        throw new Error(`Failed to upload avatar: ${uploadError.message}`);
    }

    const { data: publicUrlData } = supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);

    const avatarUrl = `${publicUrlData.publicUrl}?v=${Date.now()}`;

    await preloadImage(avatarUrl);

    const { error: updateError } = await supabase
        .from("profiles")
        .update({ avatar_url: avatarUrl })
        .eq("id", user.id);

    if (updateError) {
        throw new Error(`Failed to update profile: ${updateError.message}`);
    }

    return { avatarUrl };
};
