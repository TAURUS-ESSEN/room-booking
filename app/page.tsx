import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search, CalendarDays, Layers } from "lucide-react";
import "./home.css";

export default function Home() {
  return (
    <main className="homepage">
      <section className="home-hero" aria-labelledby="home-title">
        <Image
          src="/hero.jpg"
          alt="A sunlit meeting room with a wooden conference table"
          fill
          priority
          sizes="(max-width: 1536px) 92vw, 1416px"
          className="home-hero-image"
        />
        <div className="home-hero-content">
          <h1 id="home-title">
            Space to think.
            <br />
            <em>Room to meet.</em>
          </h1>
          <p>Find and book a meeting room that works for you.</p>
          <div className="home-hero-actions">
            <Link href="/rooms" className="home-primary-link">
              Find your room <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
            <Link href="/login" className="home-demo-link">
              Try the demo
            </Link>
          </div>
        </div>
        <p className="home-caption">Meeting spaces, thoughtfully chosen.</p>
      </section>

      <div className="home-office-info">
        <span>One office</span>
        <span>Monday–Friday · 08:00–18:00 UTC</span>
        <span>Hourly bookings</span>
      </div>

      <section className="home-features" aria-labelledby="features-title">
        <div className="home-features-intro">
          <h2 id="features-title">
            A considered way
            <br />
            to book.
          </h2>
          <p>Find the right setting. Make the time yours.</p>
        </div>
        <div className="home-feature-list">
          <div className="home-feature">
            <Search size={32} strokeWidth={1.5} aria-hidden="true" />
            <h3>Discover your space</h3>
            <p>Filter by capacity, equipment and hourly price.</p>
          </div>
          <div className="home-feature">
            <CalendarDays size={32} strokeWidth={1.5} aria-hidden="true" />
            <h3>Choose your time</h3>
            <p>Check availability and review the total before booking.</p>
          </div>
          <div className="home-feature">
            <Layers size={32} strokeWidth={1.5} aria-hidden="true" />
            <h3>Keep plans flexible</h3>
            <p>View your bookings and cancel upcoming reservations.</p>
          </div>
        </div>
      </section>

      <section className="home-assistant" aria-labelledby="assistant-title">
        <div className="home-assistant-intro">
          <p className="home-eyebrow">AI assistant</p>
          <h2 id="assistant-title">A little help finding your next space.</h2>
          <p>An AI assistant for room search and booking.</p>
        </div>
        <blockquote>“A room for six, tomorrow at 10 AM.”</blockquote>
      </section>
    </main>
  );
}
