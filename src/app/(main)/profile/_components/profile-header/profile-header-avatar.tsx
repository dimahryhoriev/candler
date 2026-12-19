'use client'

import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar";
import { useOnlineStatus } from "@/hooks/network/use-online-status";
import { useAvatarUrl } from "@/hooks/use-avatar-url";

interface ProfileHeaderAvatarProps {
    displayName: string;
};

export function ProfileHeaderAvatar({
    displayName,
}: ProfileHeaderAvatarProps) {
    const isOnline = useOnlineStatus();
    const { avatarUrl, setAvatarUrl } = useAvatarUrl();

    return (
        <Avatar
            className="cursor-pointer"
            size="6xl"
            isUpdatable={ true }
            url={ avatarUrl }
            onUrlChange={ setAvatarUrl }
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
