import SubscriptionPage from "@/app/(public)/home/subscription/SubscriptionPage";
import CheckAuthStatus from "@/components/CheckAuthStatus";

export default function Subscription() {
    return (
        <div>
            <CheckAuthStatus />
            <SubscriptionPage />
        </div>
    )
}