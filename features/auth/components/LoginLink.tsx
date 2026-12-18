"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LoginLink() {
  const pathName = usePathname();

  return (
    <Link href={`/login?next=${encodeURIComponent(pathName)}`} className="signInBtn">
      Sign in to book this room
    </Link>
  );
}
