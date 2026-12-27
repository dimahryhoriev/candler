import { Button } from "@/components/ui/button";
import { fetchAvatarUrl } from "@/lib/api/supabase/session/user/fetch-avatar-url";
import { getUser } from "@/lib/api/supabase/session/user/get-user";
import Link from "next/link";
import { ProfileDropdownMenu } from "./profile-dropdown-menu";

export async function HeaderActions() {
    const user = await getUser();
    const userId = user?.id ?? null;
    const initialAvatarUrl = await fetchAvatarUrl(userId)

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
