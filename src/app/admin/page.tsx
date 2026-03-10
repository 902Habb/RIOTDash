"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Event,
  EVENT_TYPES,
  formatDate,
  formatTime,
  getDaysUntil,
} from "@/lib/events";

type EventFormData = {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: string;
  spots: string;
  featured: boolean;
};

const emptyForm: EventFormData = {
  title: "",
  description: "",
  date: "",
  time: "",
  location: "",
  type: "workshop",
  spots: "50",
  featured: false,
};

export default function AdminPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<EventFormData>(emptyForm);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [notification, setNotification] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  async function fetchEvents() {
    try {
      const res = await fetch("/api/events");
      const data = await res.json();
      setEvents(data);
    } catch {
      showNotification("error", "Failed to load events");
    } finally {
      setLoading(false);
    }
  }

  function showNotification(type: "success" | "error", message: string) {
    setNotification({ type, message });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);

    try {
      if (editing) {
        const res = await fetch("/api/events", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: editing, ...form, spots: Number(form.spots) }),
        });
        if (!res.ok) throw new Error();
        showNotification("success", "Event updated successfully");
      } else {
        const res = await fetch("/api/events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error();
        showNotification("success", "Event created successfully");
      }

      setForm(emptyForm);
      setEditing(null);
      setShowForm(false);
      fetchEvents();
    } catch {
      showNotification("error", "Failed to save event");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await fetch(`/api/events?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      showNotification("success", "Event deleted");
      setDeleteConfirm(null);
      fetchEvents();
    } catch {
      showNotification("error", "Failed to delete event");
    }
  }

  function startEdit(event: Event) {
    setForm({
      title: event.title,
      description: event.description,
      date: event.date,
      time: event.time,
      location: event.location,
      type: event.type,
      spots: event.spots.toString(),
      featured: event.featured,
    });
    setEditing(event.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const totalRegistered = events.reduce((s, e) => s + e.registered, 0);
  const totalSpots = events.reduce((s, e) => s + e.spots, 0);
  const upcomingEvents = events.filter((e) => getDaysUntil(e.date) >= 0);

  return (
    <>
      <Navbar />

      <main className="pt-20 min-h-screen">
        {/* Notification */}
        {notification && (
          <div
            className={`fixed top-20 right-4 z-50 px-6 py-3 rounded-xl font-medium text-sm shadow-2xl transition-all ${
              notification.type === "success"
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {notification.message}
          </div>
        )}

        {/* Header */}
        <section className="py-12 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-riot-navy/50 to-transparent" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-black mb-2">
                  Admin Dashboard
                </h1>
                <p className="text-riot-gray">
                  Manage events for the RIOT cancer research community.
                </p>
              </div>
              <button
                onClick={() => {
                  setForm(emptyForm);
                  setEditing(null);
                  setShowForm(!showForm);
                }}
                className="px-6 py-3 bg-ccs-red text-white font-bold rounded-xl hover:bg-ccs-red-dark transition-all flex items-center gap-2 self-start"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={showForm ? "M6 18L18 6M6 6l12 12" : "M12 4v16m8-8H4"}
                  />
                </svg>
                {showForm ? "Cancel" : "Add Event"}
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[
                {
                  label: "Total Events",
                  value: events.length,
                  color: "text-white",
                },
                {
                  label: "Upcoming",
                  value: upcomingEvents.length,
                  color: "text-ccs-red",
                },
                {
                  label: "Total Registered",
                  value: totalRegistered,
                  color: "text-green-400",
                },
                {
                  label: "Available Spots",
                  value: totalSpots - totalRegistered,
                  color: "text-amber-400",
                },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4">
                  <div className={`text-2xl font-black ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-riot-gray mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Event Form */}
        {showForm && (
          <section className="pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="glass-card rounded-2xl p-6 md:p-8">
                <h2 className="text-xl font-bold mb-6">
                  {editing ? "Edit Event" : "Create New Event"}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Title */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-riot-gray mb-2">
                        Event Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.title}
                        onChange={(e) =>
                          setForm({ ...form, title: e.target.value })
                        }
                        placeholder="e.g., Cancer Research 101: Getting Started"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-riot-gray/50 focus:outline-none focus:border-ccs-red/50"
                      />
                    </div>

                    {/* Description */}
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-riot-gray mb-2">
                        Description *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={form.description}
                        onChange={(e) =>
                          setForm({ ...form, description: e.target.value })
                        }
                        placeholder="Describe the event, what attendees will learn, etc."
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-riot-gray/50 focus:outline-none focus:border-ccs-red/50 resize-none"
                      />
                    </div>

                    {/* Date */}
                    <div>
                      <label className="block text-sm font-medium text-riot-gray mb-2">
                        Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) =>
                          setForm({ ...form, date: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-ccs-red/50"
                      />
                    </div>

                    {/* Time */}
                    <div>
                      <label className="block text-sm font-medium text-riot-gray mb-2">
                        Time *
                      </label>
                      <input
                        type="time"
                        required
                        value={form.time}
                        onChange={(e) =>
                          setForm({ ...form, time: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-ccs-red/50"
                      />
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-sm font-medium text-riot-gray mb-2">
                        Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.location}
                        onChange={(e) =>
                          setForm({ ...form, location: e.target.value })
                        }
                        placeholder="e.g., Dalhousie University, Halifax, NS"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-riot-gray/50 focus:outline-none focus:border-ccs-red/50"
                      />
                    </div>

                    {/* Type */}
                    <div>
                      <label className="block text-sm font-medium text-riot-gray mb-2">
                        Event Type *
                      </label>
                      <select
                        value={form.type}
                        onChange={(e) =>
                          setForm({ ...form, type: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-ccs-red/50"
                      >
                        {Object.entries(EVENT_TYPES).map(([key, val]) => (
                          <option key={key} value={key} className="bg-riot-dark">
                            {val.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Spots */}
                    <div>
                      <label className="block text-sm font-medium text-riot-gray mb-2">
                        Available Spots *
                      </label>
                      <input
                        type="number"
                        required
                        min="1"
                        value={form.spots}
                        onChange={(e) =>
                          setForm({ ...form, spots: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-ccs-red/50"
                      />
                    </div>

                    {/* Featured */}
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="featured"
                        checked={form.featured}
                        onChange={(e) =>
                          setForm({ ...form, featured: e.target.checked })
                        }
                        className="w-5 h-5 accent-ccs-red"
                      />
                      <label
                        htmlFor="featured"
                        className="text-sm font-medium text-riot-gray"
                      >
                        Featured Event (shown prominently on events page)
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-8 py-3 bg-ccs-red text-white font-bold rounded-xl hover:bg-ccs-red-dark transition-all disabled:opacity-50"
                    >
                      {saving
                        ? "Saving..."
                        : editing
                          ? "Update Event"
                          : "Create Event"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(false);
                        setEditing(null);
                        setForm(emptyForm);
                      }}
                      className="px-8 py-3 border border-white/20 text-white font-medium rounded-xl hover:bg-white/5 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        )}

        {/* Events List */}
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold mb-6">
              Manage Events
              <span className="text-riot-gray text-sm font-normal ml-2">
                ({events.length} total)
              </span>
            </h2>

            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="glass-card rounded-xl p-6 animate-pulse"
                  >
                    <div className="h-5 bg-white/10 rounded w-1/3 mb-3" />
                    <div className="h-4 bg-white/10 rounded w-2/3" />
                  </div>
                ))}
              </div>
            ) : events.length === 0 ? (
              <div className="text-center py-16 glass-card rounded-2xl">
                <div className="text-6xl mb-4">&#128197;</div>
                <h3 className="text-xl font-bold mb-2">No events yet</h3>
                <p className="text-riot-gray mb-6">
                  Create your first event to get started.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="px-6 py-3 bg-ccs-red text-white font-bold rounded-xl hover:bg-ccs-red-dark transition-all"
                >
                  Create Event
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {events
                  .sort(
                    (a, b) =>
                      new Date(a.date).getTime() - new Date(b.date).getTime()
                  )
                  .map((event) => {
                    const daysUntil = getDaysUntil(event.date);
                    const isPast = daysUntil < 0;
                    const typeInfo = EVENT_TYPES[event.type];
                    const fillPercent = Math.round(
                      (event.registered / event.spots) * 100
                    );

                    return (
                      <div
                        key={event.id}
                        className={`glass-card rounded-xl p-6 ${isPast ? "opacity-60" : ""}`}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                          {/* Event info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <span
                                className={`${typeInfo.color} text-white text-xs font-bold px-2.5 py-0.5 rounded-full`}
                              >
                                {typeInfo.label}
                              </span>
                              {event.featured && (
                                <span className="bg-amber-400/10 text-amber-400 text-xs font-bold px-2.5 py-0.5 rounded-full">
                                  Featured
                                </span>
                              )}
                              {isPast && (
                                <span className="bg-white/5 text-riot-gray text-xs font-bold px-2.5 py-0.5 rounded-full">
                                  Past
                                </span>
                              )}
                            </div>
                            <h3 className="font-bold text-lg truncate">
                              {event.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-riot-gray">
                              <span>
                                {formatDate(event.date)} at{" "}
                                {formatTime(event.time)}
                              </span>
                              <span className="truncate">
                                {event.location}
                              </span>
                            </div>
                          </div>

                          {/* Registration bar */}
                          <div className="w-full lg:w-48 shrink-0">
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-riot-gray">
                                {event.registered}/{event.spots}
                              </span>
                              <span className="font-bold text-riot-gray">
                                {fillPercent}%
                              </span>
                            </div>
                            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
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

                          {/* Actions */}
                          <div className="flex gap-2 shrink-0">
                            <button
                              onClick={() => startEdit(event)}
                              className="p-2.5 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all"
                              title="Edit event"
                            >
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                />
                              </svg>
                            </button>
                            {deleteConfirm === event.id ? (
                              <div className="flex gap-1">
                                <button
                                  onClick={() => handleDelete(event.id)}
                                  className="px-3 py-2 bg-red-500 text-white text-xs font-bold rounded-lg hover:bg-red-600 transition-all"
                                >
                                  Confirm
                                </button>
                                <button
                                  onClick={() => setDeleteConfirm(null)}
                                  className="px-3 py-2 bg-white/5 text-white text-xs font-bold rounded-lg hover:bg-white/10 transition-all"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setDeleteConfirm(event.id)}
                                className="p-2.5 bg-white/5 border border-white/10 rounded-lg hover:bg-red-500/20 hover:border-red-500/30 transition-all"
                                title="Delete event"
                              >
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                  />
                                </svg>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
