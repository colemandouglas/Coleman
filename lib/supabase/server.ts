import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Creates a Supabase client for use on the SERVER: in pages, server actions
 * and API routes. It reads and writes the login session through cookies.
 *
 * Make a new client for each request. Never share one between requests.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Pages can't set cookies, only server actions and API routes can.
            // That's fine here: proxy.ts refreshes the session cookie on every
            // request anyway.
          }
        },
      },
    },
  );
}

/**
 * Returns the signed-in user, or null when nobody is signed in.
 *
 * Use this for every permission check. getUser() asks Supabase to confirm the
 * session is real, so a faked cookie can't get through.
 */
export async function getCurrentUser() {
  // Until Supabase is connected (README "Setup"), nobody can be signed in.
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return null;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}
