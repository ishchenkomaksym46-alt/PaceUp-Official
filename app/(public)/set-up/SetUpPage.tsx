'use client'

import {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {api} from "@/lib/api";
import {TrainingsType} from "@/app/(public)/set-up/(types)/types";
import AxiosXHR = Axios.AxiosXHR;

function hasResponseStatus(error: unknown, status: number): boolean {
    if (typeof error !== "object" || error === null || !("response" in error)) {
        return false;
    }

    const response = error.response;
    return typeof response === "object"
        && response !== null
        && "status" in response
        && response.status === status;
}

const trainings: TrainingsType = {
    Monday: false,
    Tuesday: false,
    Wednesday: false,
    Thursday: false,
    Friday: false,
    Saturday: false,
    Sunday: false,
}

export default function SetUpPage() {
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const router = useRouter();

    useEffect(() => {
        const checkAuthStatus = async () => {
            setError('');
            setLoading(true);

            try {
                const response = await api.post('/auth/valid', { withCredentials: true });

                if(!response || response.status !== 201) {
                    return router.push('/login');
                } else {
                    console.log('User is authenticated')
                }
            } catch (validError) {
                if (!hasResponseStatus(validError, 401)) {
                    setError(`Could not check auth status: ${validError instanceof Error ? validError.message : 'Unknown error'}`);
                    return;
                }

                try {
                    await api.post('/auth/refresh');
                } catch (refreshError) {
                    if (hasResponseStatus(refreshError, 401)) {
                        router.push('/auth/signin');
                        return;
                    }

                    setError(`Could not refresh session: ${refreshError instanceof Error ? refreshError.message : 'Unknown error'}`);
                }
            } finally {
                setLoading(false);
            }
        }

        checkAuthStatus();
    }, [])

    const handleSubmitTraining = async () => {
        setError('');
        setLoading(true);

        try {
            const response: AxiosXHR<any> = await api.post('/user/add-trainings', { trainings }, { withCredentials: true });

            if(!response || response.status !== 201) {
                console.error(response);
                setError(response.data.message);
                return;
            } else {
                const isSetUpResponse: AxiosXHR<any> = await api.post('/user/setup-complete', {}, { withCredentials: true });

                if(!isSetUpResponse || isSetUpResponse.status !== 201) {
                    console.error(isSetUpResponse);
                    setError(isSetUpResponse.data.message);
                    return
                } else {
                    router.push('/home');
                }
            }
        } catch (e) {
            setError(`Error occurred while submitting your trainings info: ${e}`);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="setup-page">
            <section className="setup-intro">
                <p className="auth-eyebrow">YOUR WEEK, YOUR WAY</p>
                <h2>Make room<br />for <span>what moves you.</span></h2>
                <p>Choose your usual training days and start building a routine around real life.</p>
                <div className="setup-week-preview" aria-hidden="true">
                    <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                    <i /><i className="is-active" /><i /><i className="is-active" /><i /><i className="is-active" /><i />
                </div>
                <div className="setup-preview-caption"><span /> A little consistency goes a long way</div>
            </section>
            <section className="setup-card">
                <div className="auth-card-topline"><span>01 <i /> WEEKLY ROUTINE</span><span>ABOUT 1 MIN</span></div>
                <p className="auth-eyebrow">BUILD YOUR BASE</p>
                <h1>When do you<br />usually train?</h1>
                <p className="setup-description">Select the days that work for you. Your routine can change whenever you do.</p>

                <div className="trainings-checks">
                    <label className="setup-day">
                        <span>Monday</span>
                        <input type="checkbox" onClick={() => trainings.Monday = !trainings.Monday}/>
                    </label>
                    <label className="setup-day">
                        <span>Tuesday</span>
                        <input type="checkbox" onClick={() => trainings.Tuesday = !trainings.Tuesday}/>
                    </label>
                    <label className="setup-day">
                        <span>Wednesday</span>
                        <input type="checkbox" onClick={() => trainings.Wednesday = !trainings.Wednesday}/>
                    </label>
                    <label className="setup-day">
                        <span>Thursday</span>
                        <input type="checkbox" onClick={() => trainings.Thursday = !trainings.Thursday}/>
                    </label>
                    <label className="setup-day">
                        <span>Friday</span>
                        <input type="checkbox" onClick={() => trainings.Friday = !trainings.Friday}/>
                    </label>
                    <label className="setup-day">
                        <span>Saturday</span>
                        <input type="checkbox" onClick={() => trainings.Saturday = !trainings.Saturday}/>
                    </label>
                    <label className="setup-day">
                        <span>Sunday</span>
                        <input type="checkbox" onClick={() => trainings.Sunday = !trainings.Sunday}/>
                    </label>
                    <button className="setup-submit button button-primary" onClick={handleSubmitTraining}>
                        {loading ? 'Saving your schedule...' : 'Save my routine'} <span aria-hidden="true">→</span>
                    </button>
                </div>
                {error && <p className="route-error" role="alert">{error}</p>}
                {loading && <p className="route-loading" role="status">Loading...</p>}
                <p className="auth-card-footnote"><span /> THERE'S NO PERFECT WEEK—JUST YOUR WEEK</p>
            </section>
        </main>
    )
}