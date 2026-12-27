'use client'

import { fetchAvatarUrl } from "@/lib/api/supabase/session/user/fetch-avatar-url";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export const AVATAR_QUERY_KEY = ['avatar'] as const;
export const AVATAR_STALE_TIME = 5 * 60 * 1000;

interface UseAvatarUrlParams {
    initialUrl?: string | null;
    userId: string;
}

export function useAvatarUrl({
    initialUrl,
    userId,
}: UseAvatarUrlParams) {
    const queryClient = useQueryClient();
    const queryKey = [...AVATAR_QUERY_KEY, userId];

    const query = useQuery({
        queryKey,
        queryFn: () => fetchAvatarUrl(userId),
        staleTime: AVATAR_STALE_TIME,
        ...(initialUrl !== undefined ? { initialData: initialUrl } : {}),
    });

    const setAvatarUrl = (url: string | null) => {
        queryClient.setQueryData(queryKey, url);
    };

    const invalidateAvatarUrl = () => {
        return queryClient.invalidateQueries({ queryKey });
    };

    return {
        avatarUrl: query.data ?? null,
        isLoading: query.isPending,
        setAvatarUrl,
        invalidateAvatarUrl,
    };
}
