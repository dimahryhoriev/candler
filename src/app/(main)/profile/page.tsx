import { Suspense } from "react";
import { ProfileHeader } from "./_components/profile-header/profile-header";

export default function ProfilePage() {
    return (
        <Suspense fallback={ null }>
            <ProfileHeader />
        </Suspense>
    );
};
