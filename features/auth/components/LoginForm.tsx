"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { useActionState } from "react";
import { login } from "@auth/actions";
import type { LoginState } from "../types";
import { useSearchParams } from "next/navigation";

const initialState: LoginState = {};

export default function LoginForm({ demoEnabled }: { demoEnabled: boolean }) {
  const [state, formAction, pending] = useActionState(login, initialState);
  const searchParams = useSearchParams();
  const next = searchParams.get("next");

  return (
    <>
      {demoEnabled && <form action={formAction} className="login-demo">
        <input type="hidden" name="next" value={next ?? "/"} />
        <p className="login-demo-label">Explore the portfolio project</p>
        <button
          type="submit"
          name="intent"
          value="demo_login"
          className="login-submit login-demo-submit"
          disabled={pending}
        >
          <Sparkles size={18} aria-hidden="true" />
          {pending ? "Signing in..." : "Try the demo"}
          <ArrowUpRight size={20} aria-hidden="true" />
        </button>
        <p>Continue with a demo account. No registration required.</p>
      </form>}
      {state.error && (
        <div className="login-error" role="alert">
          {state.error}
        </div>
      )}
      {demoEnabled && <div className="login-divider"><span>or sign in with your account</span></div>}
      <form action={formAction} className="login-form">
        <input type="hidden" name="next" value={next ?? "/"} />
        <label htmlFor="email" className="login-field">
          Email
          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </label>
        <label htmlFor="password" className="login-field">
          Password
          <input id="password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required />
        </label>

        <button type="submit" name="intent" value="login" className="login-submit login-account-submit" disabled={pending}>
          {pending ? "Signing in..." : "Sign in"}
          <ArrowUpRight size={20} aria-hidden="true" />
        </button>
      </form>
    </>
  );
}
