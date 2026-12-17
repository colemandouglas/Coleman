import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold">Ops Dashboard</h1>
      <p className="text-zinc-600 dark:text-zinc-400">
        Internal operations dashboard (prototype).
      </p>
      <div className="flex gap-3">
        <Link
          href="/dashboard"
          className="rounded bg-zinc-900 px-4 py-2 text-white dark:bg-white dark:text-black"
        >
          Go to dashboard
        </Link>
        <Link
          href="/login"
          className="rounded border border-zinc-300 px-4 py-2 dark:border-zinc-700"
        >
          Sign in
        </Link>
      </div>
    </main>
  );
}
