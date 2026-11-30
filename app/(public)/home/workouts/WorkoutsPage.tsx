'use client'

import {useEffect, useState} from "react";
import CheckAuthStatus from "@/components/CheckAuthStatus";
import {api} from "@/lib/api";
import AxiosXHR = Axios.AxiosXHR;
import {TrainingsType} from "@/app/(public)/home/workouts/(types)/types";
import {LuActivity, LuArrowUpRight, LuDumbbell, LuSparkles} from "react-icons/lu";

export default function WorkoutsPage() {
    const [trainingDescription, setTrainingDescription] = useState<string>('');
    const [training, setTraining] = useState<TrainingsType[]>([]);
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        const getTrainings = async () => {
            setError('');
            setLoading(true);

            try {
                const response: AxiosXHR<any> = await api.get('/workouts/get', { withCredentials: true });

                if(!response || response.status !== 200) {
                    return setError('Trainings not found');
                } else {
                    return setTraining(response.data.trainings);
                }
            } catch (e) {
                setError(`Error occurred while trying to get your trainings: ${e instanceof Error ? e.message : 'Unknown error'}`);
            } finally {
                setLoading(false);
            }
        }

        getTrainings();
    }, []);

    const handleSubmit = async () => {
        setError('')
        setLoading(true)

        try {
            const response: AxiosXHR<any> = await api.post('/workouts/create', { trainingDescription }, { withCredentials: true });

            if(!response || response.status !== 201) {
                return setError(response.data.message);
            } else {
                setTraining(response.data.trainings)
            }
        } catch (e) {
            return setError(`Error occurred while trying to save your training: ${e instanceof Error ? e.message : 'Unknown error'}`)
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="workouts-page">
            <CheckAuthStatus />
            <form className="workout-form" onSubmit={handleSubmit}>
                <div className="workout-form-heading">
                    <span className="workout-form-icon"><LuDumbbell aria-hidden="true" /></span>
                    <div><p className="home-card-kicker">CAPTURE THE EFFORT</p><h2>How did you move today?</h2></div>
                    <span className="workout-form-sparkle"><LuSparkles aria-hidden="true" /></span>
                </div>
                <label htmlFor="training-description">Add a note to your training log</label>
                <textarea id="training-description" className="training-description" placeholder="The distance, the feeling, the little win..."
                    onChange={(e) => setTrainingDescription(e.target.value)}/>
                <div className="workout-form-footer">
                    <span><LuActivity aria-hidden="true" /> Every session counts</span>
                    <button className="button button-primary workout-submit">Save workout <LuArrowUpRight aria-hidden="true" /></button>
                </div>
            </form>

            {training.length > 0 ? (
                <section className="workout-history">
                    <div className="route-card-heading">
                        <div><p className="home-card-kicker">YOUR CONSISTENCY, IN MOTION</p><h2>Training history</h2></div>
                        <span className="competition-count">{training.length}</span>
                    </div>
                    <div className="workout-list">
                    {training.map((el: TrainingsType) => (
                        <article className="workout-entry" key={el.id}>
                            <span className="workout-entry-mark"><LuActivity aria-hidden="true" /></span>
                            <div>
                                <p>{el.trainingDescription}</p>
                                <time>{new Date(el.createdAt).toLocaleString()}</time>
                            </div>
                        </article>
                    ))}
                    </div>
                </section>
            ) : (
                <div className="route-empty-state">
                    <span className="home-empty-icon"><LuDumbbell aria-hidden="true" /></span>
                    <strong>Your training story starts here</strong>
                    <p>Log your first session and keep a record of every step forward.</p>
                </div>
            )}

            {error && <p className="route-error" role="alert">{error}</p>}
            {loading && <p className="route-loading" role="status">Loading...</p>}
        </section>
    )
}