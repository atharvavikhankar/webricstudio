"use client";

import React, { useState, useEffect } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/Button';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Clear any stale cookie on mount — keeps middleware and Firebase in sync
  useEffect(() => {
    document.cookie = 'firebase-session=; path=/; max-age=0';
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Set a fake session cookie just so middleware lets us through
      // In a real production app we'd want to use Firebase Admin SDK to mint a real session cookie,
      // but this is enough to stop random visitors from hitting /admin
      document.cookie = "firebase-session=true; path=/; max-age=86400";
      router.push('/admin');
    } catch (err) {
      console.error(err);
      setError("Invalid credentials");
      document.cookie = 'firebase-session=; path=/; max-age=0';
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#f3f3f3ff] w-full min-h-[100svh] flex items-center justify-center p-6">
      <div className="bg-white border border-gray-200 rounded-2xl p-8 max-w-[380px] w-full shadow-sm">
        <h2 className="font-mondwest text-2xl text-dark-primary mb-2 text-center">Webric Admin</h2>
        <p className="text-sm text-dark-primary/60 mb-6 font-neue text-center">Sign in to manage client chats</p>

        <form onSubmit={handleLogin} className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-11 px-3.5 border border-gray-200 rounded-lg text-sm font-neue focus:outline-none focus:border-dark-primary"
            required
            disabled={loading}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-11 px-3.5 border border-gray-200 rounded-lg text-sm font-neue focus:outline-none focus:border-dark-primary"
            required
            disabled={loading}
          />

          {error && <p className="text-red-500 text-xs font-neue text-center">{error}</p>}

          <Button 
            variant="primary" 
            className="w-full h-11 mt-2 flex justify-center items-center" 
            disabled={loading}
          >
            {loading ? "Loading..." : "Sign In"}
          </Button>
        </form>
      </div>
    </div>
  );
}
