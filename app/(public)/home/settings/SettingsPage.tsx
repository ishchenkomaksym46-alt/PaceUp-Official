'use client'

import { useState } from "react";
import {api} from "@/lib/api";
import AxiosXHR = Axios.AxiosXHR;
import {useRouter} from "next/navigation";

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
        <div>
            <h1>Settings</h1>

            <div className="settings">
                <div className="change-username">
                    <p>Change Username</p>
                    <input type="text"
                           placeholder="New Username: "
                           onChange={(e) => setNewUsername(e.target.value)} />
                    <button onClick={onUsernameChange}
                            disabled={changing}>{changing ? <p>Changing...</p> : <p>Change</p>}</button>
                </div>

                <div className="change-password">
                    <p>Old Password</p>
                    <input type="password"
                           placeholder="Old Password: "
                           onChange={(e) => setOldPassword(e.target.value)} />

                    <p>Change Password</p>
                    <input type="password"
                           placeholder="New Password: "
                           onChange={(e) => setNewPassword(e.target.value)}
                           minLength={8} />

                    <p>Confirm Password</p>
                    <input type="password"
                           placeholder="Confirm Password: "
                           onChange={(e) => setConfirmPassword(e.target.value)} />

                    <button onClick={onPasswordChange}
                            disabled={changingPassword}>{changingPassword ? <p>Changing...</p> : <p>Change</p>}</button>
                </div>

                <button
                    className="bg-red-600 nav-cta cursor-pointer"
                    disabled={loading}
                    onClick={handleDelete}>{loading ? <p>Deleting...</p> : <p>DELETE ACCOUNT</p>}</button>
                {error && <p>{error}</p>}
            </div>
        </div>
    )
}