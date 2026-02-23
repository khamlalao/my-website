'use client';

import { supabase } from '@/libs/supabase';

export default function Login() {
  const login = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
    });
  };

  return (
    <button
      onClick={login}
      className="bg-red-600 px-6 py-3 rounded-xl"
    >
      Login with Google
    </button>
  );
}