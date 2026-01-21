'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import gsap from 'gsap';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';

export default function LoginPage() {
    const router = useRouter();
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

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Special Admin Credentials Bypass
        if (email === 'viraj@gmail.com' && password === 'viraj1111') {
            toast.success('Admin access granted');

            // Set a custom admin cookie to satisfy the middleware
            document.cookie = "tm_admin_session=true; path=/; max-age=86400";

            router.push('/admin');
            router.refresh();
            return;
        }

        const supabase = createClient();
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            toast.error(error.message);
            setIsLoading(false);
            return;
        }

        toast.success('Welcome back!');
        router.push('/');
        router.refresh();
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center px-4 pt-20">
            <div ref={containerRef} className="w-full max-w-sm">
                <div className="mb-12">
                    <span className="label text-[#c9a962] block mb-4 text-center">AUTHENTICATION</span>
                    <h2 className="text-4xl font-light text-center uppercase tracking-tight text-white mb-2">Welcome</h2>
                    <p className="text-white/40 text-sm font-light text-center">Enter your details to access your account</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-8">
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
                        <div className="flex justify-between items-center">
                            <label className="label">Password</label>
                            <Link href="/forgot-password" title="Forgot Password" className="text-[10px] uppercase text-[#c9a962] hover:text-white transition-colors">
                                Forgot?
                            </Link>
                        </div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="input-minimal"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full btn-minimal btn-primary py-5 mt-4"
                    >
                        {isLoading ? 'Processing...' : 'Sign In'}
                    </button>
                </form>

                <div className="mt-12 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
                    <p className="text-white/40 text-[11px] uppercase tracking-widest">
                        Don&apos;t have an account?
                    </p>
                    <Link href="/signup" className="text-sm font-light hover:text-[#c9a962] transition-colors uppercase tracking-widest">
                        Create an account
                    </Link>
                </div>
            </div>
        </div>
    );
}
