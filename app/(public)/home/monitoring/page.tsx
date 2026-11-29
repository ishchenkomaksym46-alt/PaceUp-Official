import MonitoringPage from "@/app/(public)/home/monitoring/MonitoringPage";
import CheckAuthStatus from "@/components/CheckAuthStatus";

export default function Monitoring() {
    return (
        <div>
            <CheckAuthStatus />
            <MonitoringPage />
        </div>
    )
}