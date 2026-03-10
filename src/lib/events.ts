export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: "workshop" | "conference" | "fundraiser" | "networking" | "seminar";
  spots: number;
  registered: number;
  image: string;
  featured: boolean;
}

export const EVENT_TYPES = {
  workshop: { label: "Workshop", color: "bg-blue-500" },
  conference: { label: "Conference", color: "bg-purple-500" },
  fundraiser: { label: "Fundraiser", color: "bg-green-500" },
  networking: { label: "Networking", color: "bg-amber-500" },
  seminar: { label: "Seminar", color: "bg-teal-500" },
} as const;

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-CA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatTime(timeStr: string): string {
  const [hours, minutes] = timeStr.split(":");
  const h = parseInt(hours);
  const ampm = h >= 12 ? "PM" : "AM";
  const displayH = h % 12 || 12;
  return `${displayH}:${minutes} ${ampm}`;
}

export function getDaysUntil(dateStr: string): number {
  const now = new Date();
  const event = new Date(dateStr + "T00:00:00");
  const diff = event.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
