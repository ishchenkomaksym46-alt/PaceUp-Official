'use client'

import {useState} from "react";
import {api} from "@/lib/api";
import AxiosXHR = Axios.AxiosXHR;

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
        <div>
            <h1 className="text-2xl">Subscription Page</h1>

            <div className="subscriptions">
                <div className="premium">
                    <h1 className="text-xl text-amber-300">PREMIUM</h1>
                    <ul className="list-disc pl-5">
                        <li>Access To Monitoring Page</li>
                        <li>Support To PaceUP</li>
                        <li>Special Mark On Your Profile</li>
                    </ul>

                    <h2>Cost: $20.99 / FOREVER!</h2>

                    <button
                        disabled={loading}
                        onClick={handleBuy}>{loading ? <p>Loading...</p> : <p>Buy Now!</p>}</button>
                    {success && <p className="text-green-500">{success}</p>}
                    {error && <p className="text-red-500">{error}</p>}
                    <p>Subscription Buy Is Demonstrative.</p>
                </div>
            </div>
        </div>
    )
}