"use client";
import { useEffect, useRef, useState } from "react";
import { VideoFx } from "@/lib/content";
export const fxDefault: VideoFx = { x: 50, y: 50, zoom: 1, start: 0, end: 0, rot: 0, loop: true };
// rs = extra scale so a video turned 90/270 degrees still covers its frame.
export const fxStyle = (f: VideoFx, rs = 1): React.CSSProperties => {
  const rot = f.rot || 0;
  const sc = f.zoom * (rot % 2 ? rs : 1);
  return {
    objectPosition: `${f.x}% ${f.y}%`,
    transformOrigin: rot ? "50% 50%" : `${f.x}% ${f.y}%`,
    transform: rot || sc !== 1 ? `rotate(${rot * 90}deg) scale(${sc})` : undefined,
  };
};
// A video that honours the framing, rotation, loop and trim chosen in the admin editor.
export default function FxVideo({
  src,
  fx,
  loop,
  controls,
  autoPlay,
  muted,
  poster,
  className = "",
}: {
  src: string;
  fx?: VideoFx;
  loop?: boolean;
  controls?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  poster?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const f = { ...fxDefault, ...fx };
  const doLoop = !!loop || f.loop !== false;
  const trimmed = f.start > 0 || f.end > 0;
  const [rs, setRs] = useState(1);
  useEffect(() => {
    const v = ref.current;
    if (!v || (f.rot || 0) % 2 === 0) {
      setRs(1);
      return;
    }
    const ro = new ResizeObserver(() => {
      if (v.clientWidth && v.clientHeight)
        setRs(Math.max(v.clientWidth / v.clientHeight, v.clientHeight / v.clientWidth));
    });
    ro.observe(v);
    return () => ro.disconnect();
  }, [f.rot]);
  const restart = () => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = f.start;
    if (doLoop) v.play().catch(() => {});
  };
  // No video chosen (or it was removed): render nothing rather than an empty source.
  if (!src) return null;
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      autoPlay={autoPlay}
      muted={muted}
      loop={doLoop && !trimmed}
      controls={controls}
      playsInline
      preload="metadata"
      className={className}
      style={fxStyle(f, rs)}
      onLoadedMetadata={() => {
        if (ref.current && f.start > 0) ref.current.currentTime = f.start;
      }}
      onTimeUpdate={() => {
        const v = ref.current;
        if (v && f.end > 0 && v.currentTime >= f.end) {
          if (doLoop) restart();
          else {
            v.pause();
            v.currentTime = f.start;
          }
        }
      }}
      onEnded={() => {
        if (doLoop && trimmed) restart();
      }}
    />
  );
}
