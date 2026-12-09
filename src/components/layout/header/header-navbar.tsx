import { Route } from "next";
import Link from "next/link";

export function HeaderNavbar() {
    return (
        <nav
            className="
                flex items-center
                text-md font-medium
            "
        >
            <HeaderNavbarButton label="Markets" href="/markets" />
            <HeaderNavbarButton label="Profile" href="/profile" />
        </nav>
    )
};

interface HeaderNavbarButtonProps {
    label: string;
    href: Route;
};

function HeaderNavbarButton({
    label,
    href,
}: HeaderNavbarButtonProps) {
    return (
        <Link
            className="
                w-fit px-6 py-2 hover:bg-muted
                rounded-full transition-colors
                duration-200
            "
            href={ href }
        >
            { label }
        </Link>
    )
}
