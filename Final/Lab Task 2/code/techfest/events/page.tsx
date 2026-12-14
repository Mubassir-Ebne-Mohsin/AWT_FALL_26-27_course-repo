"use client";

import { useState } from "react";
import EventCard from "../components/EventCard";
import { categories, events } from "../data";

export default function TechFestEventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter((event) => event.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          All Events
        </h1>
        <p className="text-sm text-slate-600 md:text-base">
          Explore all AIUB Tech Fest 2026 sessions and filter by category.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter events by category"
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category;
            const buttonClasses = isSelected
              ? "border border-blue-600 bg-blue-600 text-white shadow-sm"
              : "border border-slate-300 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-600";

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${buttonClasses}`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="text-sm font-medium text-slate-500">
          Showing {filteredEvents.length} of {events.length} events
        </p>
      </div>

      {/* Responsive Grid of Event Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
