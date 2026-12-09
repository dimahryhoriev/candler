'use client'

import { useOnlineStatus } from "@/hooks/network/use-online-status";
import { cn } from "@/lib/utils";

export function ProfileHeaderOnlineStatus() {
    const isOnline = useOnlineStatus();

    return (
        <span
            className={ cn(
                'text-base',
                isOnline ? 'text-emerald-500' : 'text-muted-foreground'
            ) }
        >
            {
                isOnline ? 'Online' : 'Offline'
            }
        </span>
    );
};
