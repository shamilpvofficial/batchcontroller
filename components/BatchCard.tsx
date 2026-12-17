import type { Batch } from "@/lib/batches";
import type { BatchState } from "@/lib/time";

type BatchCardProps = {
  batch: Batch;
  state: BatchState | null;
  countdown: string;
  progress: number;
};

export default function BatchCard({ batch, state, countdown, progress }: BatchCardProps) {
  const status = state === "running" ? "Running now" : state === "waiting" ? "Stopped · Waiting" : state === "finished" ? "Stopped · Finished" : "Checking time";
  const label = state === "running" ? "Time remaining" : state === "waiting" ? `Starts at ${formatTime(batch.startHour)}` : state === "finished" ? "Batch ended" : "Local time";

  return (
    <article className={`batch-card${state === "running" ? " is-running" : ""}${state === "finished" ? " is-finished" : ""}`}>
      <div className="card-topline">
        <span className="batch-tag">BATCH {batch.id}</span>
        <span className={`status-pill ${state ?? "checking"}`}><span className="status-dot" />{status}</span>
      </div>
      <div className="batch-heading">
        <h2>{batch.name}</h2>
        <p>{formatTime(batch.startHour)} <span aria-hidden="true">—</span> {formatTime(batch.endHour)}</p>
      </div>
      <div className="timer-block" aria-live="off">
        <p className="timer-label">{label}</p>
        <p className="countdown">{countdown}</p>
      </div>
      <div className="progress-track" role="progressbar" aria-label={`${batch.name} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)}>
        <span className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <p className="card-note">{batch.label}</p>
    </article>
  );
}

function formatTime(hour: number): string {
  const suffix = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:00 ${suffix}`;
}
