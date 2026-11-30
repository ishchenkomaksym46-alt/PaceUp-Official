'use client'

import {useState} from "react";
import {api} from "@/lib/api";
import {useRouter} from "next/navigation";

export default function SigninPage() {
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [count, setCount] = useState<number>(1);
    const router = useRouter();

    const nextStep = (data: string) => {
        setLoading(true);

        if(!data) {
            setError('Please fill in all fields');
        } else {
            setCount(count + 1);
            setLoading(false);
        }
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if(!email || !password) {
            return setError('Please fill in all fields!')
        }

        try {
            const response = await api.post('/auth/signin', {
                email,
                password,
            });
            console.log(1);

            if(!response || response.status !== 201) {
                setError('Error occurred while signing up. Please try again.');
                console.log(2)
            } else {
                console.log('Sign in successful!')
                window.dispatchEvent(new CustomEvent('auth-state-changed', { detail: true }));
                router.push('/home')
                console.log(4)
            }
        } catch (e) {
            setError('An error occurred while signing in. Please try again.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-page auth-page-signin">
            <section className="auth-showcase">
                <span className="auth-showcase-mark" aria-hidden="true">P</span>
                <p className="auth-eyebrow">PACEUP · YOUR TRAINING SPACE</p>
                <h2>Every mile<br />has a <span>meaning.</span></h2>
                <p className="auth-showcase-copy">Your training, race goals, and progress—ready when you are.</p>
                <div className="auth-showcase-card">
                    <span className="auth-showcase-card-icon" aria-hidden="true">↗</span>
                    <div><small>YOUR NEXT PERSONAL BEST</small><strong>Starts with showing up.</strong></div>
                    <span className="auth-showcase-arrow" aria-hidden="true">↗</span>
                    <div className="auth-showcase-chart" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
                </div>
                <div className="auth-showcase-points"><span>TRAIN WITH INTENTION</span><i /><span>MOVE AT YOUR PACE</span></div>
            </section>

            <section className="auth-card">
                <div className="auth-card-topline"><span className="auth-card-step">01 <i /> 02</span><span>MEMBER ACCESS</span></div>
                <p className="auth-eyebrow">WELCOME BACK</p>
                <h1>Good to see<br />you again.</h1>
                <p className="auth-description">Sign in to pick up where your training journey left off.</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    {count === 1 && (
                        <>
                            <label className="auth-field">
                                <span>Email address</span>
                                <input type="text" placeholder="Your Email" onChange={(e) => setEmail(e.target.value)} required/>
                            </label>
                            <button className="auth-button button button-primary" type="button" onClick={() => nextStep(email)}>Continue <span aria-hidden="true">→</span></button>
                        </>
                    )}
                    {count === 2 && (
                        <>
                            <label className="auth-field">
                                <span>Password</span>
                                <input type="password" placeholder="Your Password" onChange={(e) => setPassword(e.target.value)} required/>
                            </label>
                            <button className="auth-button button button-primary" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'} <span aria-hidden="true">→</span></button>
                        </>
                    )}
                    {error && <p className="auth-error" role="alert">{error}</p>}
                </form>
                <p className="auth-card-footnote"><span /> YOUR PROGRESS IS WAITING FOR YOU</p>
            </section>
        </main>
    )
}