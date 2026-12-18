"use client";

import { LogOut } from "lucide-react";
import { useFormStatus } from "react-dom";

export default function LogoutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="inline-flex h-10 items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-gray-400 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
      disabled={pending}
    >
      <LogOut className="h-4 w-4" />
      {pending ? "Signing out..." : "Log out"}
    </button>
  );
}
