import type { Batch } from "./batches";

export type BatchState = "running" | "waiting" | "finished";

export function formatHMS(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
}

export function getBatchState(batch: Batch, now: Date): BatchState {
  const hour = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
  if (hour < batch.startHour) return "waiting";
  if (hour >= batch.endHour) return "finished";
  return "running";
}

export function getSecondsUntilHour(hour: number, now: Date): number {
  const end = new Date(now);
  end.setHours(hour, 0, 0, 0);
  return Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
}

export function formatBatchTime(hour: number): string {
  return new Date(2000, 0, 1, hour).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}
