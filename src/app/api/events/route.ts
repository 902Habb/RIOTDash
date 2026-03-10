import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { Event } from "@/lib/events";

const DATA_FILE = path.join(process.cwd(), "src/data/events.json");

function readEvents(): Event[] {
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw);
}

function writeEvents(events: Event[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(events, null, 2));
}

export async function GET() {
  const events = readEvents();
  return NextResponse.json(events);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const events = readEvents();

  const newEvent: Event = {
    id: Date.now().toString(),
    title: body.title,
    description: body.description,
    date: body.date,
    time: body.time,
    location: body.location,
    type: body.type,
    spots: Number(body.spots),
    registered: 0,
    image: body.image || "",
    featured: body.featured || false,
  };

  events.push(newEvent);
  writeEvents(events);

  return NextResponse.json(newEvent, { status: 201 });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();
  const events = readEvents();
  const index = events.findIndex((e) => e.id === body.id);

  if (index === -1) {
    return NextResponse.json({ error: "Event not found" }, { status: 404 });
  }

  events[index] = { ...events[index], ...body };
  writeEvents(events);

  return NextResponse.json(events[index]);
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  let events = readEvents();
  events = events.filter((e) => e.id !== id);
  writeEvents(events);

  return NextResponse.json({ success: true });
}
