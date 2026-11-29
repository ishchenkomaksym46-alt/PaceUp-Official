import SettingsPage from "@/app/(public)/home/settings/SettingsPage";
import CheckAuthStatus from "@/components/CheckAuthStatus";

export default function Settings() {
    return (
        <div>
            <CheckAuthStatus />
            <SettingsPage />
        </div>
    )
}