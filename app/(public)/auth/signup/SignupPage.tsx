'use client'

import {useState} from "react";
import {api} from "@/lib/api";
import {useRouter} from "next/navigation";
import {SignupFormData, SportOption} from "@/app/(public)/auth/(types)/types";

export default function SignupPage() {
    const [username, setUsername] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [sport, setSport] = useState<SportOption>({ value: 'Swimming' });
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const router = useRouter();
    const [count, setCount] = useState<number>(1);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post<SignupFormData>('/auth/signup', {
                username,
                email,
                password,
                sport: sport.value,
            }, { withCredentials: true });

            if(!response || response.status !== 201) {
                setError('Error signing up. No response from server');
            } else {
                console.log('Signup successful:', response.data);
                window.dispatchEvent(new CustomEvent('auth-state-changed', { detail: true }));
                router.push('/home');
            }
        } catch (err) {
            setError('An error occurred while signing up. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    const nextStep = (data: string) => {
        setLoading(true);

        if(!data) {
            setError('Please fill in all fields');
        } else {
            setCount(count + 1);
            setLoading(false);
        }
    }

    return (
        <main className="auth-page auth-page-signup">
            <section className="auth-showcase signup-showcase">
                <span className="auth-showcase-mark" aria-hidden="true">P</span>
                <p className="auth-eyebrow">A FRESH START, AT YOUR PACE</p>
                <h2>Build a rhythm<br />that <span>moves you.</span></h2>
                <p className="auth-showcase-copy">One place for your workouts, race-day goals, and every win in between.</p>
                <div className="signup-showcase-list">
                    <div><span>01</span><strong>Make it yours</strong><small>Set up your athlete profile</small></div>
                    <div><span>02</span><strong>Find your rhythm</strong><small>Shape a routine that fits</small></div>
                    <div><span>03</span><strong>Keep moving forward</strong><small>See your progress take shape</small></div>
                </div>
                <span className="auth-showcase-orbit auth-showcase-orbit-one" aria-hidden="true" />
                <span className="auth-showcase-orbit auth-showcase-orbit-two" aria-hidden="true" />
            </section>
            <section className="auth-card">
                <div className="auth-card-topline"><span className="auth-card-step">0{count} <i /> 04</span><span>YOUR PROFILE</span></div>
                <div className="signup-progress" aria-hidden="true"><span style={{ width: `${count * 25}%` }} /></div>
                <p className="auth-eyebrow">START YOUR JOURNEY</p>
                <h1>{count === 4 ? "Find your pace." : "Create your account."}</h1>
                <p className="auth-description">Step {count} of 4 <span className="auth-step-divider">·</span> {["Choose a username", "Add your email", "Create a password", "Pick your sport"][count - 1]}</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {count === 1 && (
                        <>
                            <label className="auth-field">
                                <span>Username</span>
                                <input type="text" name="username" placeholder="Username" minLength={3} maxLength={20}
                                       onChange={(e) => setUsername(e.target.value)}
                                       required/>
                            </label>
                            <button className="auth-button button button-primary" type="button" onClick={() => nextStep(username)} disabled={loading}>
                                Continue <span aria-hidden="true">→</span>
                            </button>
                        </>
                    )}

                    {count === 2 && (
                        <>
                            <label className="auth-field">
                                <span>Email address</span>
                                <input type="email" name="email" placeholder="Email" minLength={3} maxLength={100}
                                       onChange={(e) => setEmail(e.target.value)}
                                       required/>
                            </label>
                            <button className="auth-button button button-primary" type="button" onClick={() => nextStep(email)} disabled={loading}>
                                Continue <span aria-hidden="true">→</span>
                            </button>
                        </>
                    )}
                    {count === 3 && (
                        <>
                            <label className="auth-field">
                                <span>Password</span>
                                <input type="password" name="password" placeholder="Password" minLength={6} maxLength={100}
                                       onChange={(e) => setPassword(e.target.value)}
                                       required/>
                            </label>
                            <button className="auth-button button button-primary" type="button" onClick={() => nextStep(password)} disabled={loading}>
                                Continue <span aria-hidden="true">→</span>
                            </button>
                        </>
                    )}
                    {count === 4 && (
                        <>
                            <label className="auth-field">
                                <span>Choose your sport</span>
                                <select onChange={(e) => setSport({ value: e.target.value as 'Swimming' | 'Running' })} required>
                                    <option>Choose your sport</option>
                                    <option value="Running">Running</option>
                                    <option value="Swimming">Swimming</option>
                                    <option value="Cycling">Cycling</option>
                                    <option value="Biathlon">Biathlon</option>
                                    <option value="Motorsport">Motorsport</option>
                                    <option value="Other">Other</option>
                                </select>
                            </label>
                            <button className="auth-button button button-primary" type="submit" disabled={loading}>
                                {loading ? 'Signing up...' : 'Create account'} <span aria-hidden="true">→</span>
                            </button>
                        </>
                    )}
                    {error && <p className="auth-error" role="alert">{error}</p>}
                </form>
                <p className="auth-card-footnote"><span /> YOUR PACE. YOUR PROGRESS.</p>
            </section>
        </main>
    )
}