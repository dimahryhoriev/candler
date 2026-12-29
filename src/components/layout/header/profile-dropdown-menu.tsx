'use client'

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAvatarUrl } from "@/hooks/use-avatar-url";
import { signOut } from "@/lib/api/supabase/session/sign-out/sign-out";
import Link from "next/link";

interface ProfileDropdownMenuProps {
    userId: string;
    displayName: string;
    initialAvatarUrl?: string | null;
};

export function ProfileDropdownMenu({
    userId,
    displayName,
    initialAvatarUrl,
}: ProfileDropdownMenuProps) {
    const { avatarUrl, setAvatarUrl } = useAvatarUrl({
        initialUrl: initialAvatarUrl,
        userId
    });

    return (
        <DropdownMenu modal={ false }>
            <DropdownMenuTrigger asChild>
                <Avatar
                    className="cursor-pointer"
                    url={ avatarUrl }
                    onUrlChange={ setAvatarUrl }
                >
                    { !avatarUrl && (
                        <AvatarFallback className="text-lg font-medium">
                            { displayName[0] }
                        </AvatarFallback>
                    ) }
                </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                className="
                    flex flex-col
                    w-64 p-1 z-9999
                "
                align="end"
                sideOffset={ 10 }
            >
                <DropdownMenuItem
                    className="
                        flex items-center gap-1 px-3 py-2 cursor-pointer
                        transition-colors duration-200
                    "
                    asChild
                >
                    <Link href="/profile">
                        <Avatar
                            className="size-10"
                            url={ avatarUrl }
                            onUrlChange={ setAvatarUrl }
                        >
                            { !avatarUrl && (
                                <AvatarFallback className="text-lg font-medium !text-muted-foreground">
                                    { displayName[0] }
                                </AvatarFallback>
                            ) }
                        </Avatar>
                        <DropdownMenuLabel className="text-sm text-black font-normal">
                            { displayName }
                        </DropdownMenuLabel>
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="mx-[3px]" />
                <form
                    className="p-2"
                    action={ signOut }
                >
                    <Button
                        size="lg"
                        variant="light-blue"
                        className="flex-1 w-full"
                    >
                        Sign Out
                    </Button>
                </form>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};
