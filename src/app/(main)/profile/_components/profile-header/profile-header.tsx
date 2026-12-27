import { ProfileHeaderAvatar } from "./profile-header-avatar";
import { ProfileHeaderOnlineStatus } from "./profile-header-online-status";

interface ProfileHeaderProps {
    userId: string;
    displayName: string;
    username: string;
    emailAddress: string;
    accountCreatedAt: string;
    initialAvatarUrl?: string | null;
}

export async function ProfileHeader({
    userId,
    displayName,
    username,
    emailAddress,
    accountCreatedAt,
    initialAvatarUrl,
}: ProfileHeaderProps) {
    return (
        <div
            className="flex gap-8"
        >
            <ProfileHeaderAvatar
                userId={ userId }
                displayName={ displayName }
                initialAvatarUrl={ initialAvatarUrl }
            />
            <div className="flex flex-col justify-between">
                <div className="flex gap-3 h-fit items-center">
                    <h1 className="text-4xl font-semibold">
                        { displayName ?? '——' }
                    </h1>
                    <ProfileHeaderOnlineStatus />
                </div>
                <div className="flex flex-col gap-2 text-muted-foreground">
                    <h2>
                        <strong className="font-medium text-foreground">Username: </strong>
                        { `@${username}` }
                    </h2>
                    <h2>
                        <strong className="font-medium text-foreground">Email address: </strong>
                        { emailAddress }
                    </h2>
                </div>
                <h3>
                    On { <strong>Candler</strong> } since: { accountCreatedAt }
                </h3>
            </div>
        </div>
    )
};
