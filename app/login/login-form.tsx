"use client";

import { useActionState } from "react";
import { signIn, signUp, type AuthState } from "./actions";

const initialState: AuthState = {};

export function LoginForm() {
  const [signInState, signInAction, signingIn] = useActionState(
    signIn,
    initialState,
  );
  const [signUpState, signUpAction, signingUp] = useActionState(
    signUp,
    initialState,
  );
  const pending = signingIn || signingUp;
  const error = signInState.error ?? signUpState.error;
  const message = signUpState.message;

  return (
    <form className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm">
        Email
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={6}
          className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}
      {message && <p className="text-sm text-green-700">{message}</p>}

      <div className="flex gap-2">
        <button
          formAction={signInAction}
          disabled={pending}
          className="flex-1 rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-black"
        >
          Sign in
        </button>
        <button
          formAction={signUpAction}
          disabled={pending}
          className="flex-1 rounded border border-zinc-300 px-4 py-2 disabled:opacity-50 dark:border-zinc-700"
        >
          Create account
        </button>
      </div>
    </form>
  );
}
