import RacesPage from "@/app/(public)/home/races/RacesPage";
import CheckAuthStatus from "@/components/CheckAuthStatus";

export default function Races() {
    return (
        <div className="dashboard-route">
            <CheckAuthStatus />
            <header className="dashboard-route-heading">
                <p className="home-dashboard-eyebrow">SET YOUR NEXT MILESTONE</p>
                <h1 className="dashboard-section-title">Competitions</h1>
                <p className="dashboard-route-description">Add upcoming races and keep your results alongside your goals.</p>
            </header>

            <RacesPage />
        </div>
    )
}