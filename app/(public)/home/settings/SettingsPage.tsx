'use client'

import { useState } from "react";
import {api} from "@/lib/api";
import AxiosXHR = Axios.AxiosXHR;
import {useRouter} from "next/navigation";
import {LuArrowUpRight, LuKeyRound, LuLockKeyhole, LuShieldCheck, LuUserRound, LuTriangleAlert} from "react-icons/lu";

export default function SettingsPage() {
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [changing, setChanging] = useState<boolean>(false);
    const router = useRouter();
    const [newUsername, setNewUsername] = useState<string>('');
    const [newPassword, setNewPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');
    const [changingPassword, setChangingPassword] = useState<boolean>(false);
    const [oldPassword, setOldPassword] = useState<string>('');

    const handleDelete = async () => {
        setError('');
        setLoading(true);

        try {
            const isConfirmed = window.confirm('Are you sure you want to delete your account?');

            if(!isConfirmed) {
                return alert('Canceled!');
            }

            const response: AxiosXHR<any> = await api.delete('/user/delete', { withCredentials: true });

            if(!response || response.status !== 200) {
                return setError(`Error occurred while deleting your account: ${response.data.message}`);
            } else {
                router.push('/auth/signin');
            }
        } catch (e) {
            return setError(`Error occurred while trying to delete your account: ${e instanceof Error ? e.message : 'Unknown error'}`)
        } finally {
            setLoading(false)
        }
    }

    const onUsernameChange = async () => {
        setError('');
        setChanging(true);

        if(!newUsername) {
            return setError('Please fill in all fields!');
        }

        try {
            const response: AxiosXHR<any> = await api.put('/user/change-username', { newUsername }, { withCredentials: true });

            if(!response || response.status !== 200) {
                return setError(response.data.message);
            } else {
                alert('Username Changed!');
            }
        } catch (e) {
            setError(`Error occurred while trying to change username: ${e instanceof Error ? e.message : 'Unknown error'}`)
        } finally {
            setChanging(false);
        }
    }

    const onPasswordChange = async () => {
        setError('');
        setChangingPassword(true);

        try {
            if(!newPassword || !confirmPassword || !oldPassword) {
                return setError('Please fill in all fields!');
            }

            if(newPassword !== confirmPassword) {
                return setError('The passwords don\'t match');
            }

            if(newPassword.length < 8) {
                return setError('Choose stronger password!');
            }

            const response: AxiosXHR<any> = await api.put('/user/change-password', { newPassword, oldPassword }, { withCredentials: true });

            if(!response || response.status !== 200) {
                return setError(response.data.message);
            } else {
                alert('Password Changed!');
            }
        } catch (e) {
            setError(`Error occurred while trying to change your password: ${e instanceof Error ? e.message : 'Unknown error'}`)
        } finally {
            setChangingPassword(false);
        }
    }

    return (
        <section className="settings-page">
            <header className="settings-heading">
                <p className="home-dashboard-eyebrow">YOUR ACCOUNT</p>
                <h1 className="dashboard-section-title">Settings</h1>
                <p className="dashboard-route-description">Manage your profile details and account security.</p>
            </header>

            <div className="settings-grid">
                <section className="settings-card change-username">
                    <div className="settings-card-heading">
                        <span className="settings-card-icon"><LuUserRound aria-hidden="true" /></span>
                        <span className="settings-card-kicker">PROFILE DETAILS</span>
                    </div>
                    <h2>Make it personal.</h2>
                    <p className="settings-card-description">Choose the name you want to see across your PaceUp space.</p>
                    <input type="text"
                           aria-label="New username"
                           placeholder="New username"
                           onChange={(e) => setNewUsername(e.target.value)} />
                    <button className="button button-primary settings-action" onClick={onUsernameChange}
                            disabled={changing}>{changing ? 'Changing...' : 'Update username'} <LuArrowUpRight aria-hidden="true" /></button>
                </section>

                <section className="settings-card change-password">
                    <div className="settings-card-heading">
                        <span className="settings-card-icon settings-security-icon"><LuLockKeyhole aria-hidden="true" /></span>
                        <span className="settings-card-kicker">ACCOUNT SECURITY</span>
                    </div>
                    <h2>Keep your account secure.</h2>
                    <p className="settings-card-description">Use your current password to set a new one.</p>
                    <input type="password"
                           aria-label="Old password"
                           placeholder="Old password"
                           onChange={(e) => setOldPassword(e.target.value)} />

                    <input type="password"
                           aria-label="New password"
                           placeholder="New password"
                           onChange={(e) => setNewPassword(e.target.value)}
                           minLength={8} />

                    <input type="password"
                           aria-label="Confirm password"
                           placeholder="Confirm new password"
                           onChange={(e) => setConfirmPassword(e.target.value)} />

                    <button className="button button-primary settings-action" onClick={onPasswordChange}
                            disabled={changingPassword}>{changingPassword ? 'Changing...' : 'Update password'} <LuArrowUpRight aria-hidden="true" /></button>
                </section>

                <section className="settings-danger-zone">
                    <span className="settings-danger-icon"><LuTriangleAlert aria-hidden="true" /></span>
                    <div>
                        <strong>Danger zone</strong>
                        <p>Deleting your account permanently removes your PaceUp profile.</p>
                    </div>
                    <button
                        className="danger-action"
                        disabled={loading}
                        onClick={handleDelete}>{loading ? 'Deleting...' : 'Delete account'}</button>
                </section>
                <div className="settings-privacy-note"><LuShieldCheck aria-hidden="true" /><span>Your account details are protected and only used to support your training.</span><LuKeyRound aria-hidden="true" /></div>
                {error && <p className="route-error settings-error" role="alert">{error}</p>}
            </div>
        </section>
    )
}