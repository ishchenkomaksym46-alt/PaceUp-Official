'use client'

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    LuActivity,
    LuArrowUpRight,
    LuCalendarDays,
    LuChevronRight,
    LuCircleCheck,
    LuClock3,
    LuDumbbell,
    LuFlag,
    LuMedal,
    LuSparkles,
} from "react-icons/lu";
import { api } from "@/lib/api";

type UserProfile = {
    username?: string;
    role?: string;
};

type Workout = {
    id: string;
    trainingDescription: string;
    createdAt: string;
};

type Competition = {
    id: string;
    name: string;
    date: string;
    type: string;
    distances: unknown;
};

type DashboardData = {
    profile: UserProfile | null;
    setupComplete: boolean;
    workouts: Workout[];
    competitions: Competition[];
};

function getStatus(error: unknown): number | undefined {
    if (typeof error !== "object" || error === null || !("response" in error)) {
        return undefined;
    }

    const response = error.response;
    if (typeof response === "object" && response !== null && "status" in response) {
        return typeof response.status === "number" ? response.status : undefined;
    }

    return undefined;
}

function getErrorMessage(error: unknown): string {
    if (typeof error === "object" && error !== null && "message" in error) {
        return typeof error.message === "string" ? error.message : "Something went wrong.";
    }
    return "Something went wrong.";
}

function formatDate(value: string, options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
}): string {
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "Date not available";
    return new Intl.DateTimeFormat("en-US", options).format(date);
}

function getDistanceLabels(distances: unknown): string[] {
    if (!Array.isArray(distances)) return [];

    return distances.flatMap((item) => {
        if (typeof item === "string") return [item];
        if (typeof item === "object" && item !== null && "distance" in item) {
            const distance = item.distance;
            return typeof distance === "string" ? [distance] : [];
        }
        return [];
    });
}

export default function HomePage() {
    const router = useRouter();
    const [data, setData] = useState<DashboardData>({
        profile: null,
        setupComplete: false,
        workouts: [],
        competitions: [],
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [today, setToday] = useState<number | null>(null);
    const [todayLabel, setTodayLabel] = useState("");

    useEffect(() => {
        let isMounted = true;

        const loadDashboard = async () => {
            setLoading(true);
            setError("");

            const requests = async () => Promise.allSettled([
                api.get<{ payload: UserProfile }>("/user/get-user"),
                api.get<{ setup: boolean }>("/user/check-setup"),
                api.get<{ trainings: Workout[] }>("/workouts/get"),
                api.get<{ competitions: Competition[] }>("/races/get"),
            ]);

            try {
                let results = await requests();

                if (results.some(result => result.status === "rejected" && getStatus(result.reason) === 401)) {
                    try {
                        await api.post("/auth/refresh");
                        results = await requests();
                    } catch {
                        router.push("/auth/signin");
                        return;
                    }
                }

                if (!isMounted) return;

                const now = new Date();
                const dayStart = new Date(now);
                dayStart.setHours(0, 0, 0, 0);
                setToday(dayStart.getTime());
                setTodayLabel(new Intl.DateTimeFormat("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                }).format(now));

                const profileResult = results[0];
                const setupResult = results[1];
                const workoutsResult = results[2];
                const competitionsResult = results[3];
                const failures = results.filter(result => result.status === "rejected");

                if (profileResult.status === "fulfilled") {
                    setData(current => ({
                        ...current,
                        profile: profileResult.value.data?.payload ?? null,
                    }));
                }
                if (setupResult.status === "fulfilled") {
                    setData(current => ({
                        ...current,
                        setupComplete: setupResult.value.data?.setup === true,
                    }));
                }
                if (workoutsResult.status === "fulfilled") {
                    setData(current => ({
                        ...current,
                        workouts: Array.isArray(workoutsResult.value.data?.trainings)
                            ? workoutsResult.value.data.trainings
                            : [],
                    }));
                }
                if (competitionsResult.status === "fulfilled") {
                    setData(current => ({
                        ...current,
                        competitions: Array.isArray(competitionsResult.value.data?.competitions)
                            ? competitionsResult.value.data.competitions
                            : [],
                    }));
                }

                if (failures.length > 0) {
                    setError("Some dashboard information could not be loaded. Please try again.");
                }
            } catch (loadError) {
                if (isMounted) setError(`Could not load your dashboard: ${getErrorMessage(loadError)}`);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        void loadDashboard();
        return () => {
            isMounted = false;
        };
    }, [router]);

    const upcomingCompetition = useMemo(() => {
        if (today === null) return null;

        return data.competitions
            .filter(competition => {
                const date = new Date(competition.date);
                return Number.isFinite(date.getTime()) && date.getTime() >= today;
            })
            .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0] ?? null;
    }, [data.competitions, today]);
    const raceResultCount = data.competitions.reduce(
        (total, competition) => total + getDistanceLabels(competition.distances).length,
        0,
    );
    const firstName = data.profile?.username?.trim() || "Athlete";
    const initials = firstName.slice(0, 1).toUpperCase();
    const recentWorkouts = data.workouts.slice(0, 4);

    return (
        <main className="home-dashboard">
            <header className="home-dashboard-heading">
                <div>
                    <p className="home-dashboard-eyebrow">{todayLabel}</p>
                    <h1>Welcome back, {firstName}<span>.</span></h1>
                    <p className="home-dashboard-subtitle">
                        A little progress each day adds up to big results. Here&apos;s your training snapshot.
                    </p>
                </div>
                <Link className="home-primary-action" href="/home/workouts">
                    Log a workout <LuArrowUpRight aria-hidden="true" />
                </Link>
            </header>

            {error && <p className="home-dashboard-alert" role="status">{error}</p>}

            <section className="home-welcome-card" aria-label="Your athlete profile">
                <div className="home-welcome-copy">
                    <span className="home-welcome-icon"><LuSparkles aria-hidden="true" /></span>
                    <p className="home-card-kicker">YOUR PACEUP SPACE</p>
                    <h2>Every session moves you forward.</h2>
                    <p>
                        Keep your training consistent, celebrate the small wins, and make your next goal happen.
                    </p>
                    <Link href="/home/races" className="home-text-link">
                        Explore your competitions <LuChevronRight aria-hidden="true" />
                    </Link>
                </div>
                <div className="home-profile-card">
                    <div className="home-profile-avatar" aria-hidden="true">{initials}</div>
                    <div className="home-profile-details">
                        <span>ATHLETE PROFILE</span>
                        <strong>{firstName}</strong>
                        <small>{data.profile?.role || "PaceUp member"}</small>
                    </div>
                    <Link href="/home/settings" className="home-profile-settings" aria-label="Open profile settings">
                        <LuArrowUpRight aria-hidden="true" />
                    </Link>
                    <div className="home-profile-divider" />
                    <div className="home-profile-status">
                        {data.setupComplete ? (
                            <><LuCircleCheck aria-hidden="true" /><span>Profile ready</span></>
                        ) : (
                            <><LuClock3 aria-hidden="true" /><span>Finish your setup</span></>
                        )}
                    </div>
                </div>
                <span className="home-welcome-orb home-welcome-orb-one" aria-hidden="true" />
                <span className="home-welcome-orb home-welcome-orb-two" aria-hidden="true" />
            </section>

            {!data.setupComplete && !loading && (
                <section className="home-setup-banner">
                    <div className="home-setup-icon"><LuCalendarDays aria-hidden="true" /></div>
                    <div>
                        <strong>Make PaceUp yours</strong>
                        <p>Set your usual training days to get the most out of your dashboard.</p>
                    </div>
                    <Link href="/set-up">Complete setup <LuChevronRight aria-hidden="true" /></Link>
                </section>
            )}

            <section className="home-stats-grid" aria-label="Your activity at a glance">
                <article className="home-stat-card">
                    <span className="home-stat-icon"><LuDumbbell aria-hidden="true" /></span>
                    <span className="home-stat-label">Workouts logged</span>
                    <strong>{loading ? "—" : data.workouts.length}</strong>
                    <small>Training sessions recorded</small>
                </article>
                <article className="home-stat-card">
                    <span className="home-stat-icon home-stat-icon-blue"><LuFlag aria-hidden="true" /></span>
                    <span className="home-stat-label">Competitions</span>
                    <strong>{loading ? "—" : data.competitions.length}</strong>
                    <small>{upcomingCompetition ? "Your next challenge is on the calendar" : "Add a goal to look forward to"}</small>
                </article>
                <article className="home-stat-card">
                    <span className="home-stat-icon home-stat-icon-gold"><LuMedal aria-hidden="true" /></span>
                    <span className="home-stat-label">Race results</span>
                    <strong>{loading ? "—" : raceResultCount}</strong>
                    <small>Distances saved across your races</small>
                </article>
            </section>

            <section className="home-content-grid">
                <article className="home-panel home-activity-panel">
                    <div className="home-panel-heading">
                        <div>
                            <p className="home-card-kicker">KEEP THE MOMENTUM</p>
                            <h2>Recent workouts</h2>
                        </div>
                        <Link href="/home/workouts" className="home-panel-link">
                            All workouts <LuArrowUpRight aria-hidden="true" />
                        </Link>
                    </div>

                    {loading ? (
                        <p className="home-empty-message">Loading your training activity…</p>
                    ) : recentWorkouts.length > 0 ? (
                        <div className="home-workout-list">
                            {recentWorkouts.map(workout => (
                                <div className="home-workout-item" key={workout.id}>
                                    <span className="home-workout-mark"><LuActivity aria-hidden="true" /></span>
                                    <div className="home-workout-copy">
                                        <strong>{workout.trainingDescription}</strong>
                                        <span>{formatDate(workout.createdAt, { month: "short", day: "numeric" })}</span>
                                    </div>
                                    <LuChevronRight className="home-workout-chevron" aria-hidden="true" />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="home-empty-state">
                            <span className="home-empty-icon"><LuDumbbell aria-hidden="true" /></span>
                            <strong>Your training story starts here</strong>
                            <p>Log your first workout and keep track of the work you put in.</p>
                            <Link href="/home/workouts">Add your first workout <LuArrowUpRight aria-hidden="true" /></Link>
                        </div>
                    )}
                </article>

                <article className="home-panel home-next-race-panel">
                    <div className="home-panel-heading">
                        <div>
                            <p className="home-card-kicker">WHAT YOU&apos;RE WORKING TOWARD</p>
                            <h2>Next competition</h2>
                        </div>
                        <span className="home-race-icon"><LuFlag aria-hidden="true" /></span>
                    </div>

                    {loading ? (
                        <p className="home-empty-message">Finding your next competition…</p>
                    ) : upcomingCompetition ? (
                        <div className="home-next-race">
                            <span className="home-race-date">
                                {formatDate(upcomingCompetition.date, { month: "short", day: "numeric" })}
                            </span>
                            <h3>{upcomingCompetition.name}</h3>
                            <p>
                                <LuCalendarDays aria-hidden="true" />
                                {formatDate(upcomingCompetition.date, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                            </p>
                            <div className="home-race-distances">
                                {getDistanceLabels(upcomingCompetition.distances).map((distance, index) => (
                                    <span key={`${distance}-${index}`}>{distance}</span>
                                ))}
                                {getDistanceLabels(upcomingCompetition.distances).length === 0 && <span>Competition day</span>}
                            </div>
                            <Link href="/home/races" className="home-race-link">
                                View competition <LuArrowUpRight aria-hidden="true" />
                            </Link>
                        </div>
                    ) : (
                        <div className="home-empty-state home-race-empty">
                            <span className="home-empty-icon"><LuFlag aria-hidden="true" /></span>
                            <strong>No upcoming race yet</strong>
                            <p>Pick a date, set a goal, and give your training a finish line.</p>
                            <Link href="/home/races">Add a competition <LuArrowUpRight aria-hidden="true" /></Link>
                        </div>
                    )}
                </article>
            </section>
        </main>
    );
}
