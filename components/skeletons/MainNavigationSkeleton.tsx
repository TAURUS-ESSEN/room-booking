import { ArrowUpRight, Building2 } from "lucide-react";

export default function MainNavigationSkeleton() {
  return (
    <nav className="site-navigation" aria-label="Main navigation" aria-busy="true">
      <span className="logo">
        <Building2 size={34} strokeWidth={1.25} aria-hidden="true" />
        Room Booking
      </span>
      <div className="navigation-links">
        <span className="menuLink">Home</span>
        <span className="menuLink">Rooms</span>
        <span className="menuLink">My bookings</span>
      </div>

      <div className="navigation-account">
        <>
          <span className="navigation-sign-in">Sign in</span>
          <span className="navigation-explore">
            Explore rooms <ArrowUpRight size={17} aria-hidden="true" />
          </span>
        </>
      </div>
    </nav>
  );
}
