import { type CookieOptions, createServerClient } from '@supabase/ssr';
import { cookies, headers } from 'next/headers';

export const createServer = async () => {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;

  const [cookieStore] = await Promise.all([Promise.resolve(cookies()), Promise.resolve(headers())]);

  return createServerClient(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll().map(c => ({ name: c.name, value: c.value })),
      setAll: (cookies: { name: string; value: string; options?: CookieOptions }[]) => {
        cookies.forEach(cookie => cookieStore.set(cookie));
      },
    },
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
  });
};
