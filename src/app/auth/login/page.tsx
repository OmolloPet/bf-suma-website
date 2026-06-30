'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';

export default function LoginPage() {
  const router = useRouter();
  const { signInWithEmail, signInWithGoogle } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error: signInError } = await signInWithEmail(email, password);
    if (signInError) {
      setError(signInError);
    } else {
      router.push('/dashboard');
    }
    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-sm px-6 py-20">
      <h1 className="mb-6 text-center font-display text-2xl font-black">Sign In</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="input"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="input"
          required
        />
        {error && <p className="text-xs text-crimson">{error}</p>}
        <Button type="submit" variant="primary" size="lg" className="w-full" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign In'}
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-white/30">
        <div className="h-px flex-1 bg-white/10" />
        or
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <Button variant="outline" size="lg" className="w-full" onClick={signInWithGoogle}>
        Continue with Google
      </Button>

      <p className="mt-6 text-center text-xs text-white/40">
        Don&apos;t have an account?{' '}
        <Link href="/auth/register" className="text-teal">
          Sign up
        </Link>
      </p>

      <style>{`
        .input {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          padding: 10px 14px;
          font-size: 13px;
          width: 100%;
          outline: none;
        }
        .input:focus { border-color: #00B4CC; }
      `}</style>
    </div>
  );
}
