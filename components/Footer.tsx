import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="flex flex-wrap items-center gap-1">
        <span>Room Booking</span>
        <span aria-hidden="true">·</span>
        <span>Portfolio project</span>
      </div>
      <div className="flex flex-wrap items-center gap-1">
        <span>© 2026</span>
        <a href="https://reitarov.dev" target="_blank" rel="noopener noreferrer" className="site-footer-credit">
          Yevhen Reitarov
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
