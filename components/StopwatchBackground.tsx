"use client";

type StopwatchBackgroundProps = { active: boolean; seconds: number | null };

export default function StopwatchBackground({ active, seconds }: StopwatchBackgroundProps) {
  const style = {
    animationDelay: seconds === null ? "0s" : `-${seconds}s`,
    animationPlayState: active ? "running" as const : "paused" as const,
  };

  return (
    <div className="stopwatch-background" aria-hidden="true">
      <svg viewBox="0 0 400 460" role="presentation" focusable="false">
        <g className="watch-hardware">
          <rect x="174" y="18" width="52" height="28" rx="9" />
          <path d="M184 46v20h32V46" />
          <g transform="rotate(45 319 105)"><rect x="305" y="81" width="28" height="58" rx="9" /></g>
          <circle className="watch-dial" cx="200" cy="245" r="158" />
          <circle className="watch-ticks" cx="200" cy="245" r="139" />
          <g className="watch-markers">
            <path d="M200 105v19M200 366v19M60 245h19M321 245h19" />
          </g>
          <g className="second-hand" style={style}>
            <path d="M200 245V130" />
          </g>
          <circle className="watch-center" cx="200" cy="245" r="8" />
        </g>
      </svg>
    </div>
  );
}
