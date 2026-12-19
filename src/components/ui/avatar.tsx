"use client"

import { getAvatarUrl } from "@/lib/api/supabase/session/user/get-avatar-url"
import { uploadAvatar } from "@/lib/api/supabase/session/user/upload-avatar"
import { cn } from "cn"
import { Pencil } from "lucide-react"
import { Avatar as AvatarPrimitive } from "radix-ui"
import * as React from "react"
import { useEffect, useRef, useState } from "react"

type AvatarSize =
    | "sm"
    | "default"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "6xl"

const avatarSizeClasses: Record<AvatarSize, string> = {
    sm: "size-6",
    default: "size-11",
    lg: "size-12",
    xl: "size-14",
    "2xl": "size-16",
    "3xl": "size-20",
    "4xl": "size-24",
    "5xl": "size-28",
    "6xl": "size-[167px]",
}

interface AvatarProps
    extends React.ComponentProps<typeof AvatarPrimitive.Root> {
    size?: AvatarSize;
    isUpdatable?: boolean;
};

function Avatar({
    className,
    size = "default",
    isUpdatable = false,
    children,
    ...props
}: AvatarProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const uploadedRef = useRef(false);

    useEffect(() => {
        let cancelled = false;

        getAvatarUrl().then((url) => {
            if (!cancelled && url && !uploadedRef.current) {
                setImageSrc(url);
            }
        });

        return () => {
            cancelled = true;
        };
    }, []);

    const handleClick = () => {
        if (!isUpdatable) return;
        inputRef.current?.click();
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (!file) return;

        uploadedRef.current = true;
        const { avatarUrl } = await uploadAvatar(file);
        setImageSrc(`${avatarUrl}?v=${Date.now()}`);
    };

    const avatarBaseProps: AvatarBaseProps = {
        size, imageSrc, children, ...props
    } as const;

    const avatarContainerClassname = cn(
        "group/avatar relative flex shrink-0",
        "rounded-full select-none cursor-pointer",
        avatarSizeClasses[size],
        className
    );

    return (
        isUpdatable ? (
            <div className="relative inline-flex shrink-0">
                <button
                    type="button"
                    onClick={ handleClick }
                    data-slot="avatar"
                    data-size={ size }
                    className={ avatarContainerClassname }
                >
                    <AvatarBase { ...avatarBaseProps } />
                    <AvatarUpdateOverlay>
                        <Pencil />
                    </AvatarUpdateOverlay>
                </button>
                <input
                    ref={ inputRef }
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={ handleFileChange }
                    className="hidden"
                />
            </div>
        ) : (
            <div className={ avatarContainerClassname }>
                <AvatarBase { ...avatarBaseProps } />
            </div >
        )
    )
}

interface AvatarBaseProps extends AvatarProps {
    imageSrc: string | null;
};

function AvatarBase({
    size,
    imageSrc,
    children,
    ...props
}: AvatarBaseProps) {
    return (
        <AvatarPrimitive.Root
            data-size={ size }
            className="
                relative flex size-full shrink-0 rounded-full after:pointer-events-none
                after:absolute after:inset-0 after:rounded-full after:border after:border-border
                after:mix-blend-darken dark:after:mix-blend-lighten
            "
            { ...props }
        >
            { imageSrc && <AvatarImage src={ imageSrc } /> }
            { children }
        </AvatarPrimitive.Root>
    )
}

function AvatarImage({
    className,
    ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
    return (
        <AvatarPrimitive.Image
            data-slot="avatar-image"
            className={ cn(
                "aspect-square size-full rounded-full object-cover",
                className
            ) }
            { ...props }
        />
    )
}

function AvatarFallback({
    className,
    ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
    return (
        <AvatarPrimitive.Fallback
            data-slot="avatar-fallback"
            className={ cn(
                "flex size-full items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground",
                "group-data-[size=sm]/avatar:text-xs",
                "group-data-[size=lg]/avatar:text-base",
                "group-data-[size=xl]/avatar:text-lg",
                "group-data-[size=2xl]/avatar:text-xl",
                "group-data-[size=3xl]/avatar:text-2xl",
                "group-data-[size=4xl]/avatar:text-3xl",
                "group-data-[size=5xl]/avatar:text-4xl",
                "group-data-[size=6xl]/avatar:text-[72px]",
                className
            ) }
            { ...props }
        />
    )
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
    return (
        <span
            data-slot="avatar-badge"
            className={ cn(
                "absolute right-1 bottom-1 z-10 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-background select-none",
                "group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
                "group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-1.5",
                "group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2",
                "group-data-[size=xl]/avatar:size-3.5 group-data-[size=xl]/avatar:[&>svg]:size-2.5",
                "group-data-[size=2xl]/avatar:size-4 group-data-[size=2xl]/avatar:ring-[3px] group-data-[size=2xl]/avatar:[&>svg]:size-2.5",
                "group-data-[size=3xl]/avatar:size-5 group-data-[size=3xl]/avatar:ring-[3px] group-data-[size=3xl]/avatar:[&>svg]:size-3",
                "group-data-[size=4xl]/avatar:size-6 group-data-[size=4xl]/avatar:ring-4 group-data-[size=4xl]/avatar:[&>svg]:size-3.5",
                "group-data-[size=5xl]/avatar:size-7 group-data-[size=5xl]/avatar:ring-[5px] group-data-[size=5xl]/avatar:[&>svg]:size-4",
                "group-data-[size=6xl]/avatar:size-10 group-data-[size=6xl]/avatar:ring-[6px] group-data-[size=6xl]/avatar:[&>svg]:size-5",
                className
            ) }
            { ...props }
        />
    )
}

function AvatarUpdateOverlay({
    className,
    children,
    ...props
}: React.ComponentProps<'div'>) {
    return (
        <span
            data-slot="avatar-update-overlay"
            aria-hidden="true"
            className={ cn(
                "pointer-events-none absolute inset-0 z-5 flex items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity duration-150 group-hover/avatar:opacity-100",
                "[&>svg]:size-4 [&>svg]:scale-90 [&>svg]:transition-transform [&>svg]:duration-150 group-hover/avatar:[&>svg]:scale-100",
                "group-data-[size=sm]/avatar:[&>svg]:size-3",
                "group-data-[size=lg]/avatar:[&>svg]:size-5",
                "group-data-[size=xl]/avatar:[&>svg]:size-5",
                "group-data-[size=2xl]/avatar:[&>svg]:size-6",
                "group-data-[size=3xl]/avatar:[&>svg]:size-7",
                "group-data-[size=4xl]/avatar:[&>svg]:size-8",
                "group-data-[size=5xl]/avatar:[&>svg]:size-9",
                "group-data-[size=6xl]/avatar:[&>svg]:size-12",
                className
            ) }
            { ...props }
        >
            { children }
        </span>
    );
};

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="avatar-group"
            className={ cn(
                "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
                className
            ) }
            { ...props }
        />
    )
}

function AvatarGroupCount({
    className,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="avatar-group-count"
            className={ cn(
                "relative flex size-11 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground ring-2 ring-background [&>svg]:size-4",
                "group-has-data-[size=sm]/avatar-group:size-6 group-has-data-[size=sm]/avatar-group:text-xs group-has-data-[size=sm]/avatar-group:[&>svg]:size-3",
                "group-has-data-[size=lg]/avatar-group:size-12 group-has-data-[size=lg]/avatar-group:text-base group-has-data-[size=lg]/avatar-group:[&>svg]:size-5",
                "group-has-data-[size=xl]/avatar-group:size-14 group-has-data-[size=xl]/avatar-group:text-lg group-has-data-[size=xl]/avatar-group:[&>svg]:size-5",
                "group-has-data-[size=2xl]/avatar-group:size-16 group-has-data-[size=2xl]/avatar-group:text-xl group-has-data-[size=2xl]/avatar-group:[&>svg]:size-6",
                "group-has-data-[size=3xl]/avatar-group:size-20 group-has-data-[size=3xl]/avatar-group:text-2xl group-has-data-[size=3xl]/avatar-group:[&>svg]:size-7",
                "group-has-data-[size=4xl]/avatar-group:size-24 group-has-data-[size=4xl]/avatar-group:text-3xl group-has-data-[size=4xl]/avatar-group:[&>svg]:size-8",
                "group-has-data-[size=5xl]/avatar-group:size-28 group-has-data-[size=5xl]/avatar-group:text-4xl group-has-data-[size=5xl]/avatar-group:[&>svg]:size-9",
                "group-has-data-[size=6xl]/avatar-group:size-[167px] group-has-data-[size=6xl]/avatar-group:text-[72px] group-has-data-[size=6xl]/avatar-group:[&>svg]:size-12",
                className
            ) }
            { ...props }
        />
    )
}

export {
    Avatar,
    AvatarBadge,
    AvatarFallback,
    AvatarGroup,
    AvatarGroupCount,
    AvatarImage
}
