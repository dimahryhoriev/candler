'use client'

import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar";
import { useOnlineStatus } from "@/hooks/network/use-online-status";

interface ProfileHeaderAvatarProps {
    displayName: string;
};

export function ProfileHeaderAvatar({
    displayName,
}: ProfileHeaderAvatarProps) {
    const isOnline = useOnlineStatus();

    return (
        <Avatar
            size="6xl"
            isUpdatable={ true }
            className="cursor-pointer"
        >
            <AvatarBadge
                className={ isOnline
                    ? 'bg-emerald-500'
                    : 'bg-muted-foreground'
                }
            />
            <AvatarFallback>
                { displayName[0] }
            </AvatarFallback>
        </Avatar>
    );
};
