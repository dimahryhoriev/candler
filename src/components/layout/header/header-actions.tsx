import { Button } from "@/components/ui/button";
import { getUser } from "@/lib/api/supabase/session/user/get-user";
import { getUserProfile } from "@/lib/api/supabase/session/user/get-user-profile";
import Link from "next/link";
import { ProfileDropdownMenu } from "./profile-dropdown-menu";

export async function HeaderActions() {
    const user = await getUser();
    const userId = user?.id ?? null;

    const profile = await getUserProfile(userId);
    const initialAvatarUrl = profile?.avatar_url ?? null;

    return (
        <div
            className="
                flex justify-between gap-2
            "
        >
            {
                !user?.id
                    ? (
                        <>
                            <Button
                                key="login-btn"
                                size="lg"
                                variant="light-blue"
                                className="flex-1 w-32"
                                asChild
                            >
                                <Link
                                    href="/login"
                                >
                                    Log In
                                </Link>
                            </Button>
                            < Button
                                key="sign-up-btn"
                                size="lg"
                                variant="blue"
                                className="flex-1 w-32"
                                asChild
                            >
                                <Link
                                    href="/sign-up"
                                >
                                    Sign Up
                                </Link>
                            </Button>
                        </>
                    )
                    : (
                        <ProfileDropdownMenu
                            userId={ user.id }
                            displayName={ user.user_metadata.name }
                            initialAvatarUrl={ initialAvatarUrl }
                        />
                    )
            }
        </div >
    );
};
