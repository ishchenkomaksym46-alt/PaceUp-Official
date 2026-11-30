import WorkoutsPage from "@/app/(public)/home/workouts/WorkoutsPage";

export default function Workouts() {
    return (
        <div className="dashboard-route">
            <header className="dashboard-route-heading">
                <p className="home-dashboard-eyebrow">YOUR TRAINING HISTORY</p>
                <h1 className="dashboard-section-title">Workouts</h1>
                <p className="dashboard-route-description">Keep a record of the sessions that move you forward.</p>
            </header>

            <WorkoutsPage />
        </div>
    )
}