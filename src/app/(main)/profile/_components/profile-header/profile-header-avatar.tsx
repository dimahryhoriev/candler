'use client'

import { Avatar, AvatarBadge, AvatarFallback } from "@/components/ui/avatar";
import { useOnlineStatus } from "@/hooks/network/use-online-status";
import { useAvatarUrl } from "@/hooks/use-avatar-url";

interface ProfileHeaderAvatarProps {
    displayName: string;
    initialAvatarUrl?: string | null;
    userId: string;
};

export function ProfileHeaderAvatar({
    displayName,
    initialAvatarUrl,
    userId,
}: ProfileHeaderAvatarProps) {
    const isOnline = useOnlineStatus();
    const { avatarUrl, setAvatarUrl } = useAvatarUrl({
        initialUrl: initialAvatarUrl,
        userId,
    });

    return (
        <div className="relative inline-flex shrink-0">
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
                { !avatarUrl && (
                    <AvatarFallback>
                        { displayName[0] }
                    </AvatarFallback>
                ) }
            </Avatar>
        </div>
    );
};
