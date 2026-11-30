'use client'

import {useState} from "react";
import {api} from "@/lib/api";
import AxiosXHR = Axios.AxiosXHR;
import {LuActivity, LuArrowUpRight, LuChartNoAxesCombined, LuCheck, LuCrown, LuSparkles} from "react-icons/lu";

export default function SubscriptionPage() {
    const [error, setError] = useState<string>('')
    const [loading, setLoading] = useState<boolean>(false);
    const [success, setSuccess] = useState<string>('')

    const handleBuy = async () => {
        setError('');
        setLoading(true);

        try {
            const response: AxiosXHR<any> = await api.put('/subscriptions/update', {}, { withCredentials: true });

            if(!response || response.status !== 200) {
                return setError(response.data.message);
            } else {
                return setSuccess('Thank You For Supporting PaceUP!');
            }
        } catch (e) {
            return setError(`Error occurred while trying to granting a subscription: ${e instanceof Error ? e.message : 'Unknown error'}`);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="subscription-page">
            <header className="settings-heading">
                <p className="home-dashboard-eyebrow">SUPPORT YOUR PROGRESS</p>
                <h1 className="dashboard-section-title">Membership</h1>
                <p className="dashboard-route-description">Unlock more ways to understand your training and support PaceUp.</p>
            </header>

            <section className="subscription-layout">
                <div className="subscription-card">
                    <div className="subscription-card-top">
                        <span className="subscription-crown"><LuCrown aria-hidden="true" /></span>
                        <span className="subscription-badge"><LuSparkles aria-hidden="true" /> ONE-TIME MEMBERSHIP</span>
                    </div>
                    <p className="subscription-kicker">PACEUP PREMIUM</p>
                    <h2>See how far<br /><span>you can go.</span></h2>
                    <p className="subscription-intro">Turn your race results into a clearer picture of your progress.</p>
                    <ul>
                        <li><LuCheck aria-hidden="true" /> Access to performance monitoring</li>
                        <li><LuCheck aria-hidden="true" /> Support the PaceUp project</li>
                        <li><LuCheck aria-hidden="true" /> A special mark on your profile</li>
                    </ul>

                    <div className="subscription-offer">
                        <p className="subscription-price"><strong>$20.99</strong><span>one-time, forever</span></p>
                        <span className="subscription-offer-note">NO RECURRING FEES</span>
                    </div>

                    <button
                        className="button button-primary subscription-button"
                        disabled={loading}
                        onClick={handleBuy}>{loading ? 'Processing...' : 'Unlock Premium'} <LuArrowUpRight aria-hidden="true" /></button>
                    {success && <p className="route-success" role="status">{success}</p>}
                    {error && <p className="route-error" role="alert">{error}</p>}
                    <p className="subscription-disclaimer">Subscription purchase is demonstrative.</p>
                </div>
                <aside className="subscription-preview">
                    <div className="subscription-preview-heading"><span><LuChartNoAxesCombined aria-hidden="true" /></span><small>PREMIUM MONITORING</small></div>
                    <h3>Your progress,<br />in perspective.</h3>
                    <p>See your race times come together across every finish line.</p>
                    <div className="subscription-chart" aria-hidden="true">
                        <div className="subscription-chart-grid"><i /><i /><i /></div>
                        <svg viewBox="0 0 300 110" preserveAspectRatio="none">
                            <defs><linearGradient id="subscription-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#37d6ae" stopOpacity=".25" /><stop offset="100%" stopColor="#37d6ae" stopOpacity="0" /></linearGradient></defs>
                            <path d="M0 25 C28 35 38 15 68 33 S107 52 132 45 S171 67 198 61 S240 82 265 76 S286 91 300 85 V110 H0Z" fill="url(#subscription-chart-fill)" />
                            <path d="M0 25 C28 35 38 15 68 33 S107 52 132 45 S171 67 198 61 S240 82 265 76 S286 91 300 85" fill="none" stroke="#37d6ae" strokeWidth="2.5" />
                        </svg>
                        <div className="subscription-chart-labels"><span>FIRST RACE</span><span>YOUR JOURNEY</span><span>PERSONAL BEST</span></div>
                    </div>
                    <div className="subscription-preview-footer"><LuActivity aria-hidden="true" /><span>Built around your results</span><span className="subscription-preview-dot" /></div>
                    <span className="subscription-preview-orb" aria-hidden="true" />
                </aside>
            </section>
        </main>
    )
}