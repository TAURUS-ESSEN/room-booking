import { createClient } from "@/lib/supabase/server";
import LoginForm from "@auth/components/LoginForm";
import { ArrowLeft, Building2 } from "lucide-react";
import { redirect } from "next/navigation";
import Link from "next/link";
import "@auth/components/login.css";

export default async function loginPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (!error && data?.claims?.sub) {
    redirect("/rooms");
  }

  return (
    <main className="login-page">
      <section className="login-card" aria-labelledby="login-title">
        <div className="login-symbol" aria-hidden="true">
          <Building2 size={32} strokeWidth={1.2} />
        </div>
        <p className="login-eyebrow">Your space awaits</p>
        <h1 id="login-title">Welcome.</h1>
        <p className="login-description">Find a room, try the assistant, and explore the booking experience.</p>

        <LoginForm demoEnabled={Boolean(process.env.DEMO_ACCOUNT_EMAIL && process.env.DEMO_ACCOUNT_PASSWORD)} />

        <Link href="/rooms" className="login-back-link">
          <ArrowLeft size={17} aria-hidden="true" /> Browse rooms without signing in
        </Link>
      </section>
    </main>
  );
}
