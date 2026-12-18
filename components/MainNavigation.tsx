"use client";
import { logout } from "@auth/actions";
import LogoutButton from "@auth/components/LogoutButton";
import { JwtPayload } from "@supabase/supabase-js";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Building2 } from "lucide-react";

type Props = {
  claims: JwtPayload | null | undefined;
  activeBookings: number | null;
};

export default function MainNavigation({ claims, activeBookings }: Props) {
  const pathName = usePathname();

  const isActiveLink = (value: string): string => {
    if (pathName === value || (value !== "/" && pathName.startsWith(value + "/"))) {
      return "activeMenuLink";
    }
    return "menuLink";
  };

  return (
    <nav className="site-navigation" aria-label="Main navigation">
      <Link href="/" className="logo">
        <Building2 size={34} strokeWidth={1.25} aria-hidden="true" />
        Room Booking
      </Link>
      <div className="navigation-links">
        <Link href="/" className={isActiveLink("/")} aria-current={pathName === "/" ? "page" : undefined}>
          Home
        </Link>
        <Link href="/rooms" className={isActiveLink("/rooms")}>
          Rooms
        </Link>
        {claims && (
          <Link href="/mybookings" className={isActiveLink("/mybookings")}>
            My bookings{activeBookings !== null ? ` (${activeBookings})` : ""}
          </Link>
        )}
      </div>

      <div className="navigation-account">
        {claims ? (
          <span className="flex gap-1 items-center">
            {claims.email}
            <form action={logout}>
              <LogoutButton />
            </form>
          </span>
        ) : (
          <>
            <Link href="/login" className="navigation-sign-in">Sign in</Link>
            <Link href="/rooms" className="navigation-explore">Explore rooms <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </>
        )}
      </div>
    </nav>
  );
}
