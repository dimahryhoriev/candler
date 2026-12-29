import { getUser } from "@/lib/api/supabase/session/user/get-user";
import { getUserProfile } from "@/lib/api/supabase/session/user/get-user-profile";
import { dateTimeFormatters } from "@/lib/format";
import { redirect } from "next/navigation";
import { ProfileHeader } from "./_components/profile-header/profile-header";

export const instant = false;

export default async function ProfilePage() {
    const user = await getUser();

    const userId = user?.id;
    if (!userId) redirect('/login');

    const profile = await getUserProfile(userId);
    const initialAvatarUrl = profile?.avatar_url ?? null;

    return (
        <ProfileHeader
            userId={ userId }
            initialAvatarUrl={ initialAvatarUrl }
            displayName={ user?.user_metadata.name ?? '——' }
            username={
                (
                    user?.user_metadata?.username
                    ??
                    profile?.username
                )
                ??
                '——'
            }
            emailAddress={ user?.email ?? '——' }
            accountCreatedAt={ user?.created_at
                ? dateTimeFormatters.DMY.format(new Date(user.created_at))
                : '--'
            }
        />
    );
};
