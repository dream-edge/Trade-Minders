'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import gsap from 'gsap';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';

export default function SignUpPage() {
    const router = useRouter();
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.fromTo(containerRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
        );
    }, []);

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const supabase = createClient();
        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: `${window.location.origin}/auth/callback`,
                data: {
                    first_name: firstName,
                    last_name: lastName,
                },
            },
        });

        if (error) {
            toast.error(error.message);
            setIsLoading(false);
            return;
        }

        toast.success('Check your email to confirm your account!');
        router.push('/login');
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-4 pt-24 pb-12">
            <div ref={containerRef} className="w-full max-w-sm">
                <div className="mb-12">
                    <span className="label text-[#c9a962] block mb-4 text-center">JOIN THE CIRCLE</span>
                    <h2 className="text-4xl font-light text-center uppercase tracking-tight text-white mb-2">Register</h2>
                    <p className="text-white/40 text-sm font-light text-center">Join Trade Minders for an exclusive experience</p>
                </div>

                <form onSubmit={handleSignUp} className="space-y-8">
                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="label">First Name</label>
                            <input
                                type="text"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                required
                                className="input-minimal"
                                placeholder="John"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="label">Last Name</label>
                            <input
                                type="text"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                required
                                className="input-minimal"
                                placeholder="Doe"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="label">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="input-minimal"
                            placeholder="your@email.com"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="label">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={8}
                            className="input-minimal"
                            placeholder="Min. 8 characters"
                        />
                    </div>

                    <p className="text-[10px] text-white/30 uppercase tracking-widest text-center leading-relaxed">
                        By registering, you agree to our Terms of Service and Privacy Policy.
                    </p>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full btn-minimal btn-primary py-5 mt-4"
                    >
                        {isLoading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>

                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
                    <p className="text-white/40 text-[11px] uppercase tracking-widest">
                        Already have an account?
                    </p>
                    <Link href="/login" className="text-sm font-light hover:text-[#c9a962] transition-colors uppercase tracking-widest">
                        Sign in instead
                    </Link>
                </div>
            </div>
        </div>
    );
}
