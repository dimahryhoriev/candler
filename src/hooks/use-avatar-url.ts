'use client'

import { fetchAvatarUrl } from "@/lib/api/supabase/session/user/fetch-avatar-url";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export const AVATAR_QUERY_KEY = ['avatar'] as const;

export function useAvatarUrl() {
    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: AVATAR_QUERY_KEY,
        queryFn: fetchAvatarUrl,
        staleTime: 5 * 60 * 1000,
    });

    const setAvatarUrl = (url: string | null) => {
        queryClient.setQueryData(AVATAR_QUERY_KEY, url);
    };

    const invalidateAvatarUrl = () => {
        return queryClient.invalidateQueries({ queryKey: AVATAR_QUERY_KEY });
    };

    return {
        avatarUrl: query.data ?? null,
        isLoading: query.isPending,
        setAvatarUrl,
        invalidateAvatarUrl,
    };
}
