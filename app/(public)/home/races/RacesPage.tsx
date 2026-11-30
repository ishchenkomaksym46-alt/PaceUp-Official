'use client'

import {useEffect, useState} from "react";
import {DistanceType, RaceType} from "@/app/(public)/home/races/(types)/races.type";
import {api} from "@/lib/api";
import AxiosXHR = Axios.AxiosXHR;
import {LuCalendarDays, LuFlag, LuMedal, LuPlus, LuSparkles, LuTrophy} from "react-icons/lu";

export default function RacesPage() {
    const [competitions, setCompetitions] = useState<RaceType[]>([]);
    const [competitionName, setCompetitionName] = useState<string>('');
    const [distances, setDistances] = useState<DistanceType[]>([{
        distance: '', time: ''
    }]);
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [date, setDate] = useState<string>('');

    useEffect(() => {
        const getCompetitions = async () => {
            setError('');

            try {
                const response: AxiosXHR<any> = await api.get('/races/get', { withCredentials: true });

                if(!response || response.status !== 200) {
                    return setError(response.data.message);
                } else {
                    setCompetitions(response.data.competitions);
                }
            } catch (e) {
                setError(`Error occurred while trying to get your competitions: ${e instanceof Error ? e.message : 'Unknown error'}`);
            }
        }

        getCompetitions();
    }, [])

    const updateDistance = (
        index: number,
        field: keyof DistanceType,
        value: string,
    ) => {
        setDistances(current =>
            current.map((item, i) =>
                i === index ? { ...item, [field]: value } : item,
            ),
        );
    };

    const addDistance = () => {
        setDistances(current => [...current, { distance: '', time: '' }]);
    };

    const removeDistance = (index: number) => {
        setDistances(current => current.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        setError('');
        setLoading(true);
        e.preventDefault();

        try {
            const response: AxiosXHR<any> = await api.post('/races/create', {
                competitionName,
                distances,
                date
            }, { withCredentials: true });

            if(!response || response.status !== 201) {
                return setError(response.data.message);
            } else {
                setCompetitions(response.data.competitions);
            }
        } catch (e) {
            setError(`Error occurred while trying to add your competition: ${e instanceof Error ? e.message : 'Unknown error'}`)
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="races-page">
                <section className="races-intro" aria-label="Race calendar overview">
                    <div className="races-intro-copy">
                        <span className="races-intro-icon"><LuFlag aria-hidden="true" /></span>
                        <p className="home-card-kicker">A FINISH LINE TO LOOK FORWARD TO</p>
                        <h2>Your next big<br /><span>moment starts here.</span></h2>
                        <p>Save the dates that matter and keep every race result close to the work behind it.</p>
                    </div>
                    <div className="races-intro-stats">
                        <div><LuCalendarDays aria-hidden="true" /><span><strong>{competitions.length}</strong><small>RACES ON YOUR CALENDAR</small></span></div>
                        <div><LuMedal aria-hidden="true" /><span><strong>Every finish</strong><small>IS PART OF YOUR STORY</small></span></div>
                    </div>
                    <LuSparkles className="races-intro-sparkle" aria-hidden="true" />
                </section>
                <form className="race-form" onSubmit={handleSubmit}>
                    <div className="route-card-heading">
                        <div>
                            <p className="home-card-kicker">MAKE IT OFFICIAL</p>
                            <h2>Add your next race</h2>
                        </div>
                        <span className="route-card-icon"><LuTrophy aria-hidden="true" /></span>
                    </div>

                    <label>
                        Competition name
                        <input
                            type="text"
                            value={competitionName}
                            placeholder="e.g. City Night Run"
                            onChange={event => setCompetitionName(event.target.value)}
                        />
                    </label>

                    <p className="race-field-heading">Distances and results</p>

                    <div className="add-distances">
                        {distances.map((item, index) => (
                            <div className="distance-row" key={index}>
                                <input
                                    type="text"
                                    aria-label={`Distance ${index + 1}`}
                                    placeholder="Distance (e.g. 5 km)"
                                    value={item.distance}
                                    onChange={event =>
                                        updateDistance(index, 'distance', event.target.value)
                                    }
                                />

                                <input
                                    type="text"
                                    aria-label={`Time for distance ${index + 1}`}
                                    placeholder="Time (e.g. 25:30)"
                                    value={item.time}
                                    onChange={event =>
                                        updateDistance(index, 'time', event.target.value)
                                    }
                                />

                                {distances.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeDistance(index)}
                                        aria-label={`Remove distance ${index + 1}`}
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}

                        <button className="race-add-distance" type="button" onClick={addDistance} aria-label="Add distance">
                            <LuPlus aria-hidden="true" /> Add another distance
                        </button>
                    </div>
                    <label>
                        Competition date
                        <input
                            type="date"
                            onChange={event => setDate(event.target.value)}
                        />
                    </label>

                    <button className="button button-primary race-submit" disabled={loading}>
                        {loading ? 'Saving competition...' : 'Save competition'}
                    </button>
            </form>

            <section className="competition-list" aria-label="Your competitions">
                <div className="route-card-heading">
                    <div>
                    <p className="home-card-kicker">THE ROAD AHEAD</p>
                        <h2>Saved competitions</h2>
                    </div>
                    <span className="competition-count">{competitions.length}</span>
                </div>
                {competitions.length > 0 ? (<div>
                    {competitions.map((el) => (
                        <article className="competition-card" key={el.id}>
                            <div className="competition-card-heading">
                                <h3>{el.name}</h3>
                                <time>{el.date}</time>
                            </div>
                            <div className="competition-distances">
                                {el.distances.map((el, index) => (
                                    <div className="competition-distance" key={index}>
                                        <span>{el.distance}</span>
                                        <strong>{el.time || 'Result pending'}</strong>
                                    </div>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>) : (<div>
                    <p className="route-empty-inline">No competitions saved yet. Add one to start building your race calendar.</p>
                </div>)}
            </section>

            {error && <p className="route-error" role="alert">{error}</p>}
        </section>
    )
}