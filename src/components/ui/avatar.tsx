"use client"

import { cn } from "cn"
import { Avatar as AvatarPrimitive } from "radix-ui"
import * as React from "react"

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

function Avatar({
    className,
    size = "default",
    ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
    size?: AvatarSize
}) {
    return (
        <AvatarPrimitive.Root
            data-slot="avatar"
            data-size={ size }
            className={ cn(
                "group/avatar relative flex shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken dark:after:mix-blend-lighten",
                avatarSizeClasses[size],
                className
            ) }
            { ...props }
        />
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
