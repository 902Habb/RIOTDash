"use client";

import { useEffect, useState } from "react";

interface StatProps {
  end: number;
  label: string;
  sublabel: string;
  prefix?: string;
  suffix?: string;
  duration?: number;
  color?: string;
}

function AnimatedStat({
  end,
  label,
  sublabel,
  prefix = "",
  suffix = "",
  duration = 2000,
  color = "text-ccs-red",
}: StatProps) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );

    const el = document.getElementById(`stat-${label.replace(/\s/g, "-")}`);
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, [label, started]);

  useEffect(() => {
    if (!started) return;

    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, end, duration]);

  return (
    <div
      id={`stat-${label.replace(/\s/g, "-")}`}
      className="text-center p-6"
    >
      <div className={`text-5xl md:text-6xl font-black ${color} mb-2`}>
        {prefix}
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-lg font-semibold text-white mb-1">{label}</div>
      <div className="text-sm text-riot-gray">{sublabel}</div>
    </div>
  );
}

export default function StatsCounter() {
  // Canadian Cancer Society stats (approximate daily figures based on annual data)
  // ~240,000 new diagnoses/year in Canada => ~657/day
  // ~85,000 deaths/year in Canada => ~233/day
  // Atlantic Canada ~10% of population => ~66 diagnoses/day, ~23 deaths/day
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-riot-black via-riot-dark to-riot-black" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            The Reality of Cancer in Canada
          </h2>
          <p className="text-riot-gray max-w-2xl mx-auto">
            Every single day, Canadian families are impacted by cancer. These
            numbers represent real people — and the urgent need for the next
            generation of researchers.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-card rounded-2xl">
            <AnimatedStat
              end={657}
              label="Diagnosed Daily"
              sublabel="New cancer cases per day in Canada"
              suffix="+"
              color="text-ccs-red"
            />
          </div>
          <div className="glass-card rounded-2xl">
            <AnimatedStat
              end={233}
              label="Lives Lost Daily"
              sublabel="Canadians lost to cancer every day"
              color="text-red-400"
            />
          </div>
          <div className="glass-card rounded-2xl">
            <AnimatedStat
              end={2}
              label="In 5 Canadians"
              sublabel="Will be diagnosed with cancer in their lifetime"
              prefix="1 in "
              color="text-amber-400"
            />
          </div>
          <div className="glass-card rounded-2xl">
            <AnimatedStat
              end={63}
              label="Survival Rate"
              sublabel="5-year net survival — we can do better"
              suffix="%"
              color="text-green-400"
            />
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-xs text-riot-gray">
            Source: Canadian Cancer Society, Canadian Cancer Statistics 2024. Atlantic Canada accounts for approximately 10% of national figures.
          </p>
        </div>
      </div>
    </section>
  );
}
