'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';

export function NewsletterSection() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSubscribed, setIsSubscribed] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));

        setIsLoading(false);
        setIsSubscribed(true);
        setEmail('');
        toast.success('Joined successfully.');
    };

    return (
        <section className="section-py bg-black border-t border-white/5">
            <div className="container">
                <div className="max-w-xl mx-auto text-center">
                    <span className="label text-[#c9a962] mb-6 block">Stay Connected</span>
                    <h2 className="text-4xl md:text-5xl font-light uppercase tracking-tight mb-6">The Newsletter</h2>
                    <p className="text-white/40 mb-12 font-light text-sm tracking-widest uppercase">Exclusive access to premium collections.</p>

                    {isSubscribed ? (
                        <div className="py-4 border border-[#c9a962]/20 text-[#c9a962] text-sm uppercase tracking-widest">
                            Subscription Confirmed
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="relative group">
                            <input
                                type="email"
                                placeholder="YOUR@EMAIL.COM"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-minimal text-center !py-6 !text-lg tracking-[0.2em]"
                                required
                            />
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="mt-8 text-[11px] uppercase tracking-[0.3em] text-white/60 hover:text-[#c9a962] transition-colors"
                            >
                                {isLoading ? 'Processing...' : 'Subscribe'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
