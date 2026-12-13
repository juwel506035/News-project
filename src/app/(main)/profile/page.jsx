'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { authClient } from '@/lib/auth-client';
import userAvatar from '@/assets/user.png';

export default function ProfilePage() {
    const { data: session, isPending } = authClient.useSession();
    const [imageUrl, setImageUrl] = useState('');
    const [message, setMessage] = useState('');
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        setImageUrl(session?.user?.image || '');
    }, [session?.user?.image]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage('');
        setIsSaving(true);

        try {
            const { error } = await authClient.updateUser({ image: imageUrl.trim() });
            if (error) {
                setMessage(error.message || 'ছবি update করা যায়নি। আবার চেষ্টা করুন।');
                return;
            }
            setMessage('আপনার profile photo update হয়েছে।');
        } catch {
            setMessage('Server-এর সঙ্গে যোগাযোগ করা যায়নি। আবার চেষ্টা করুন।');
        } finally {
            setIsSaving(false);
        }
    };

    if (isPending) {
        return <main className="container mx-auto px-4 py-16 text-center">Profile লোড হচ্ছে…</main>;
    }

    if (!session?.user) {
        return (
            <main className="container mx-auto px-4 py-16 text-center">
                <p className="mb-4">ছবি বদলাতে আগে login করুন।</p>
                <Link href="/login" className="text-blue-600 underline">Login</Link>
            </main>
        );
    }

    return (
        <main className="container mx-auto flex min-h-[70vh] max-w-xl items-center px-4 py-10">
            <section className="w-full rounded-xl bg-white p-6 shadow-md sm:p-8">
                <h1 className="mb-2 text-2xl font-bold">Profile photo</h1>
                <p className="mb-6 text-sm text-slate-600">
                    একটি সরাসরি image URL দিন। ছবি upload করতে হলে আগে সেটি image hosting-এ রাখতে হবে।
                </p>

                <div className="mb-6 flex justify-center">
                    <img
                        src={imageUrl || userAvatar.src}
                        alt="Profile photo preview"
                        className="h-24 w-24 rounded-full object-cover ring-2 ring-slate-200"
                        onError={(event) => { event.currentTarget.src = userAvatar.src; }}
                    />
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <label className="block text-sm font-medium" htmlFor="imageUrl">Photo URL</label>
                    <input
                        id="imageUrl"
                        type="url"
                        value={imageUrl}
                        onChange={(event) => setImageUrl(event.target.value)}
                        placeholder="https://example.com/my-photo.jpg"
                        className="input w-full"
                        required
                    />
                    {message && <p role="status" className="text-sm text-slate-700">{message}</p>}
                    <button type="submit" className="btn w-full bg-slate-800 text-white" disabled={isSaving}>
                        {isSaving ? 'Saving…' : 'Save photo'}
                    </button>
                </form>
            </section>
        </main>
    );
}
