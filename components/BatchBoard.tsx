"use client";

import { useEffect, useState } from "react";
import { batches } from "@/lib/batches";
import { formatHMS, getBatchState, getSecondsUntilHour } from "@/lib/time";
import BatchCard from "@/components/BatchCard";
import StopwatchBackground from "@/components/StopwatchBackground";

export function TodayDate() {
  const [date, setDate] = useState<string | null>(null);

  useEffect(() => {
    setDate(new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" }));
  }, []);

  return <p className="today-date">{date ?? " "}</p>;
}

export default function BatchBoard() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // The first tick happens after mount to keep the server and initial client render identical.
    setNow(new Date());
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const active = now !== null && batches.some((batch) => getBatchState(batch, now) === "running");
  const seconds = now?.getSeconds() ?? null;

  return (
    <>
      <StopwatchBackground active={active} seconds={seconds} />
      <section className="batch-grid" aria-label="Daily batch schedule">
        {batches.map((batch) => {
          const state = now ? getBatchState(batch, now) : null;
          const progress = !now ? 0 : state === "finished" ? 100 : state === "waiting" ? 0 : ((now.getTime() - new Date(now).setHours(batch.startHour, 0, 0, 0)) / ((batch.endHour - batch.startHour) * 3600000)) * 100;
          const countdown = !now ? "--:--:--" : state === "waiting" ? "--:--:--" : state === "finished" ? "00:00:00" : formatHMS(getSecondsUntilHour(batch.endHour, now));
          return <BatchCard key={batch.id} batch={batch} state={state} countdown={countdown} progress={Math.min(100, Math.max(0, progress))} />;
        })}
      </section>
    </>
  );
}
