'use client'

import CheckAuthStatus from "@/components/CheckAuthStatus";
import {useEffect, useState} from "react";
import {NotificationType} from "@/app/(public)/notifications/(types)/types";
import {api} from "@/lib/api";
import AxiosXHR = Axios.AxiosXHR;
import {
    LuActivity,
    LuArrowUpRight,
    LuBell,
    LuCalendarDays,
    LuChevronRight,
} from "react-icons/lu";

const TRAINING_REMINDER_TITLE =
    "Hey! It's Seems Like You Have Training Today!";

function showFirstTrainingReminderPerDay(items: NotificationType[]) {
    const seenDays = new Set<string>();

    return [...items]
        .sort(
            (a, b) =>
                new Date(a.createdAt).getTime() -
                new Date(b.createdAt).getTime(),
        )
        .filter((item) => {
            if (item.title !== TRAINING_REMINDER_TITLE) return true;

            const date = new Date(item.createdAt);
            const dayKey = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

            if (seenDays.has(dayKey)) return false;

            seenDays.add(dayKey);
            return true;
        })
        .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
        );
}

export default function NotificationsPage() {
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [notifications, setNotifications] = useState<NotificationType[]>([]);

    useEffect(() => {
        const getNotifications = async () => {
            setError('');
            setLoading(true);

            try {
                const response: AxiosXHR<any> = await api.get('/notifications/get', { withCredentials: true });

                if(!response || response.status !== 200) {
                    return setError(`Error occurred while fetching notifications: ${response.data}`);
                } else {
                    setNotifications(showFirstTrainingReminderPerDay(response.data.data));
                }
            } catch (e) {
                setError(`Error occurred while getting notifications: ${e instanceof Error ? e.message : 'Unknown error'}`);
            } finally {
                setLoading(false);
            }
        }

        getNotifications();
    }, [])

    return (
        <main className="home-dashboard notifications-dashboard">
            <CheckAuthStatus />
            <header className="home-dashboard-heading">
                <div>
                    <p className="home-dashboard-eyebrow">PACEUP UPDATES</p>
                    <h1>Notifications<span>.</span></h1>
                    <p className="home-dashboard-subtitle">
                        Stay in rhythm with the reminders and activity that keep your training moving.
                    </p>
                </div>
                <div className="home-primary-action notification-count">
                    <LuBell aria-hidden="true" />
                    {notifications.length} {notifications.length === 1 ? "update" : "updates"}
                </div>
            </header>

            <section className="home-welcome-card notification-welcome" aria-label="Notification overview">
                <div className="home-welcome-copy">
                    <span className="home-welcome-icon"><LuActivity aria-hidden="true" /></span>
                    <p className="home-card-kicker">YOUR PACEUP SPACE</p>
                    <h2>Small reminders. Stronger routines.</h2>
                    <p>Every session adds up. Find your latest training reminders and updates below.</p>
                </div>
                <div className="home-profile-card">
                    <div className="home-profile-avatar"><LuBell aria-hidden="true" /></div>
                    <div className="home-profile-details">
                        <span>RECENT ACTIVITY</span>
                        <strong>{notifications.length} {notifications.length === 1 ? "update" : "updates"}</strong>
                        <small>Latest updates first</small>
                    </div>
                    <span className="home-profile-settings notification-profile-icon" aria-hidden="true">
                        <LuArrowUpRight />
                    </span>
                    <div className="home-profile-divider" />
                    <div className="home-profile-status">
                        <LuCalendarDays aria-hidden="true" />
                        <span>Your training, in focus</span>
                    </div>
                </div>
                <span className="home-welcome-orb home-welcome-orb-one" aria-hidden="true" />
                <span className="home-welcome-orb home-welcome-orb-two" aria-hidden="true" />
            </section>

            <section className="home-panel notification-panel" aria-label="Your notifications">
                <div className="home-panel-heading">
                    <div>
                        <p className="home-card-kicker">KEEP THE MOMENTUM</p>
                        <h2>Recent updates</h2>
                    </div>
                    <span className="home-panel-link">
                        Activity feed <LuArrowUpRight aria-hidden="true" />
                    </span>
                </div>

                {notifications.length > 0 ? (
                    <div className="home-workout-list notification-list">
                        {notifications.map((el: NotificationType) => (
                            <article className="home-workout-item notification-item" key={el.id}>
                                <span className="home-workout-mark notification-item-mark">
                                    <LuBell aria-hidden="true" />
                                </span>
                                <div className="home-workout-copy notification-copy">
                                    <strong>{el.title}</strong>
                                    <span>{el.description}</span>
                                    <time>{new Date(el.createdAt).toLocaleString()}</time>
                                </div>
                                <LuChevronRight className="home-workout-chevron" aria-hidden="true" />
                            </article>
                        ))}
                    </div>
                ) : !loading && !error ? (
                    <div className="home-empty-state notification-empty">
                        <span className="home-empty-icon"><LuBell aria-hidden="true" /></span>
                        <strong>You&apos;re all caught up</strong>
                        <p>New reminders and activity will show up here.</p>
                    </div>
                ) : null}
                {error && <p className="home-dashboard-alert" role="alert">{error}</p>}
                {loading && <p className="home-empty-message" role="status">Loading your updates…</p>}
            </section>
        </main>
    )
}