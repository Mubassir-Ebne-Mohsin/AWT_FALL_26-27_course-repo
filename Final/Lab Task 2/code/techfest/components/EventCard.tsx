"use client";

import { useRouter } from "next/navigation";
import type { TechFestEvent } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

interface EventCardProps {
  event: TechFestEvent;
}

export default function EventCard({ event }: EventCardProps) {
  const router = useRouter();
  const isFull = event.booked >= event.seats;

  const handleBook = () => {
    if (isFull) return;
    router.push(`/techfest/register?event=${encodeURIComponent(event.title)}`);
  };

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow transition-shadow duration-200 hover:shadow-xl">
      <div>
        <div className="flex items-center justify-between gap-2">
          <CategoryBadge category={event.category} />
          <span className="text-xs font-medium text-slate-500">
            {event.date}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold text-slate-900">{event.title}</h3>

        <div className="mt-2 space-y-1 text-sm text-slate-600">
          <p className="flex items-center gap-2">
            <svg
              className="h-4 w-4 shrink-0 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
              />
            </svg>
            <span>{event.date}, 2026</span>
          </p>
          <p className="flex items-center gap-2">
            <svg
              className="h-4 w-4 shrink-0 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
              />
            </svg>
            <span>{event.venue}</span>
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <SeatsBar booked={event.booked} seats={event.seats} />

        <button
          type="button"
          disabled={isFull}
          onClick={handleBook}
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
        >
          {isFull ? "Sold out" : "Book Seat"}
        </button>
      </div>
    </article>
  );
}
