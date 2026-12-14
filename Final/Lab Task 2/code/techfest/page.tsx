import Link from "next/link";
import EventCard from "./components/EventCard";
import { events } from "./data";

export default function TechFestHomePage() {
  const totalEvents = events.length;
  const totalSeats = events.reduce((sum, event) => sum + event.seats, 0);
  const totalBooked = events.reduce((sum, event) => sum + event.booked, 0);
  const availableSeats = totalSeats - totalBooked;
  const featuredEvents = events.slice(0, 3);

  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-8 text-white shadow-lg md:p-10">
        <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-100">
          Jan 10 – 13, 2026 &middot; AIUB Campus
        </span>

        <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
          AIUB Tech Fest 2026
        </h1>

        <p className="mt-4 max-w-2xl text-base text-sky-100 md:text-lg">
          Join four days of coding marathons, hands-on engineering workshops,
          and live robotics and AI project showcases across the AIUB campus.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/techfest/register"
            className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-indigo-700 shadow transition-colors hover:bg-sky-50 md:text-base"
          >
            Register Now
          </Link>
          <Link
            href="/techfest/events"
            className="rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 md:text-base"
          >
            Browse Events
          </Link>
        </div>
      </section>

      {/* Stats Row */}
      <section aria-label="Festival statistics">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Total Events</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">
              {totalEvents}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Coding, Workshop &amp; Showcase tracks
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Total Seats</p>
            <p className="mt-2 text-3xl font-extrabold text-sky-600">
              {totalSeats}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Across campus labs, auditorium &amp; field
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">Seats Booked</p>
            <p className="mt-2 text-3xl font-extrabold text-indigo-600">
              {totalBooked}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {availableSeats} seats still remaining
            </p>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section aria-labelledby="featured-events-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="featured-events-heading"
              className="text-2xl font-bold tracking-tight text-slate-900"
            >
              Featured Events
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Reserve your spot early — popular sessions fill up fast.
            </p>
          </div>
          <Link
            href="/techfest/events"
            className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800"
          >
            View all {totalEvents} events &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
