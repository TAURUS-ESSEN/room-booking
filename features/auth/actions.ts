"use server";

import { redirect } from "next/navigation";
import { createClient } from "@supabase/server";
import { revalidatePath } from "next/cache";
import { loginSchema, type LoginState } from "./types";

export async function login(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  const isDemo = formData.get("intent") === "demo_login";
  if (isDemo && (!process.env.DEMO_ACCOUNT_EMAIL || !process.env.DEMO_ACCOUNT_PASSWORD)) {
    return { error: "Demo sign-in is unavailable." };
  }
  const result = loginSchema.safeParse({
    email: isDemo ? process.env.DEMO_ACCOUNT_EMAIL : formData.get("email"),
    password: isDemo ? process.env.DEMO_ACCOUNT_PASSWORD : formData.get("password"),
    next: formData.get("next"),
  });

  if (!result.success) {
    return { error: "Enter a valid email address and password." };
  }

  const supabase = await createClient();
  const { email, password, next } = result.data;
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: isDemo ? "Demo sign-in is unavailable. Please try again." : "Invalid email address or password." };
  }

  redirect(next);
}

export async function logout() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error("Failed to sign out");
  }

  revalidatePath("/", "layout");
}
