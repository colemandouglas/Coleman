import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/supabase/server";
import { signOut } from "@/app/login/actions";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-8">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      {/* The part that reads the login session loads on its own, inside this
          boundary. Next.js requires that for anything that reads cookies. */}
      <Suspense fallback={<p className="text-zinc-500">Loading…</p>}>
        <SignedInUser />
      </Suspense>
    </main>
  );
}

async function SignedInUser() {
  // The permission check happens HERE, on the server. Hiding things in the
  // browser is never enough on its own.
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="flex items-center justify-between gap-4 rounded border border-zinc-200 p-4 dark:border-zinc-800">
      <p>
        Signed in as <strong>{user.email}</strong>
      </p>
      <form action={signOut}>
        <button className="rounded border border-zinc-300 px-3 py-1 text-sm dark:border-zinc-700">
          Sign out
        </button>
      </form>
    </div>
  );
}
