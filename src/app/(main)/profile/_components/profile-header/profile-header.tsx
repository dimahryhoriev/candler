import { getUser } from "@/lib/api/supabase/session/user/get-user";
import { dateTimeFormatters } from "@/lib/format";
import { ProfileHeaderAvatar } from "./profile-header-avatar";
import { ProfileHeaderOnlineStatus } from "./profile-header-online-status";

export async function ProfileHeader() {
    const user = await getUser();
    const displayName = user?.user_metadata.name ?? '——';
    const username = user?.user_metadata?.username ?? '——';
    const emailAddress = user?.email ?? '——';

    const accountCreatedAt = user?.created_at
        ? dateTimeFormatters.DMY.format(new Date(user.created_at))
        : '--'

    return (
        <div
            className="flex gap-8"
        >
            <ProfileHeaderAvatar displayName={ displayName } />
            <div className="flex flex-col justify-between">
                <div className="flex gap-3 h-fit items-center">
                    <h1 className="text-4xl font-semibold">
                        { displayName }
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
