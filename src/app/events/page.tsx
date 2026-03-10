"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Event, EVENT_TYPES, formatDate, formatTime, getDaysUntil } from "@/lib/events";

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchEvents();
    // Poll for new events every 30 seconds (live tracker)
    const interval = setInterval(fetchEvents, 30000);
    return () => clearInterval(interval);
  }, []);

  async function fetchEvents() {
    try {
      const res = await fetch("/api/events");
      const data = await res.json();
      setEvents(data);
    } catch {
      console.error("Failed to fetch events");
    } finally {
      setLoading(false);
    }
  }

  const filteredEvents = events
    .filter((e) => filter === "all" || e.type === filter)
    .filter(
      (e) =>
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const featuredEvents = events.filter((e) => e.featured);
  const upcomingCount = events.filter((e) => getDaysUntil(e.date) >= 0).length;
  const totalSpots = events.reduce((sum, e) => sum + e.spots, 0);
  const totalRegistered = events.reduce((sum, e) => sum + e.registered, 0);

  return (
    <>
      <Navbar />

      <main className="pt-20 min-h-screen">
        {/* Header */}
        <section className="py-16 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-riot-navy/50 to-transparent" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <div className="inline-block bg-ccs-red/10 text-ccs-red text-sm font-bold px-4 py-1.5 rounded-full mb-4">
                  LIVE EVENT TRACKER
                </div>
                <h1 className="text-4xl md:text-5xl font-black mb-3">
                  Upcoming Events
                </h1>
                <p className="text-riot-gray text-lg max-w-xl">
                  Discover cancer research events, workshops, and networking
                  opportunities across Atlantic Canada.
                </p>
              </div>

              {/* Quick stats */}
              <div className="flex gap-6">
                <div className="text-center">
                  <div className="text-2xl font-black text-ccs-red">
                    {upcomingCount}
                  </div>
                  <div className="text-xs text-riot-gray">Upcoming</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-green-400">
                    {totalRegistered}
                  </div>
                  <div className="text-xs text-riot-gray">Registered</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-amber-400">
                    {totalSpots - totalRegistered}
                  </div>
                  <div className="text-xs text-riot-gray">Spots Left</div>
                </div>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-riot-gray"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search events by name, location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-riot-gray focus:outline-none focus:border-ccs-red/50 transition-colors"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    filter === "all"
                      ? "bg-ccs-red text-white"
                      : "bg-white/5 text-riot-gray hover:text-white border border-white/10"
                  }`}
                >
                  All
                </button>
                {Object.entries(EVENT_TYPES).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => setFilter(key)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      filter === key
                        ? "bg-ccs-red text-white"
                        : "bg-white/5 text-riot-gray hover:text-white border border-white/10"
                    }`}
                  >
                    {val.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Events */}
        {filter === "all" && searchQuery === "" && featuredEvents.length > 0 && (
          <section className="pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-amber-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Featured Events
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredEvents.map((event) => (
                  <EventCard key={event.id} event={event} featured />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Events */}
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold mb-6">
              {filter === "all" ? "All Events" : `${EVENT_TYPES[filter as keyof typeof EVENT_TYPES]?.label} Events`}
              <span className="text-riot-gray text-sm font-normal ml-2">
                ({filteredEvents.length} events)
              </span>
            </h2>

            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="glass-card rounded-2xl p-6 animate-pulse"
                  >
                    <div className="h-4 bg-white/10 rounded w-1/3 mb-4" />
                    <div className="h-6 bg-white/10 rounded w-3/4 mb-3" />
                    <div className="h-4 bg-white/10 rounded w-full mb-2" />
                    <div className="h-4 bg-white/10 rounded w-2/3 mb-6" />
                    <div className="h-10 bg-white/10 rounded" />
                  </div>
                ))}
              </div>
            ) : filteredEvents.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">&#128269;</div>
                <h3 className="text-xl font-bold mb-2">No events found</h3>
                <p className="text-riot-gray">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}

            {/* Live indicator */}
            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-riot-gray">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Live — auto-refreshes every 30 seconds
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function EventCard({
  event,
  featured = false,
}: {
  event: Event;
  featured?: boolean;
}) {
  const daysUntil = getDaysUntil(event.date);
  const spotsLeft = event.spots - event.registered;
  const fillPercent = Math.round((event.registered / event.spots) * 100);
  const typeInfo = EVENT_TYPES[event.type];
  const isPast = daysUntil < 0;

  return (
    <div
      className={`glass-card rounded-2xl overflow-hidden hover:border-ccs-red/30 transition-all group ${
        featured ? "ring-1 ring-amber-400/20" : ""
      } ${isPast ? "opacity-60" : ""}`}
    >
      {/* Type badge + date */}
      <div className="p-6 pb-0">
        <div className="flex items-center justify-between mb-3">
          <span
            className={`${typeInfo.color} text-white text-xs font-bold px-3 py-1 rounded-full`}
          >
            {typeInfo.label}
          </span>
          {daysUntil >= 0 && daysUntil <= 7 ? (
            <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2 py-1 rounded-full">
              {daysUntil === 0
                ? "TODAY"
                : daysUntil === 1
                  ? "TOMORROW"
                  : `${daysUntil} days away`}
            </span>
          ) : isPast ? (
            <span className="text-xs font-bold text-riot-gray bg-white/5 px-2 py-1 rounded-full">
              PAST
            </span>
          ) : null}
        </div>

        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-ccs-red transition-colors leading-snug">
          {event.title}
        </h3>

        <p className="text-sm text-riot-gray line-clamp-2 mb-4">
          {event.description}
        </p>

        {/* Details */}
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-riot-gray">
            <svg
              className="w-4 h-4 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span>
              {formatDate(event.date)} at {formatTime(event.time)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-riot-gray">
            <svg
              className="w-4 h-4 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="truncate">{event.location}</span>
          </div>
        </div>
      </div>

      {/* Registration bar */}
      <div className="p-6 pt-4">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-riot-gray">
            {event.registered}/{event.spots} registered
          </span>
          <span
            className={`font-bold ${
              spotsLeft <= 5
                ? "text-red-400"
                : spotsLeft <= 15
                  ? "text-amber-400"
                  : "text-green-400"
            }`}
          >
            {spotsLeft} spots left
          </span>
        </div>
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              fillPercent >= 90
                ? "bg-red-500"
                : fillPercent >= 70
                  ? "bg-amber-500"
                  : "bg-green-500"
            }`}
            style={{ width: `${fillPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
