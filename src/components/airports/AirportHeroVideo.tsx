import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

/** The existing high-priority panorama remains beneath this optional animation. */
export function AirportHeroVideo({ src, poster }: { src: string; poster: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"loading" | "enabled" | "static">("loading");
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [inView, setInView] = useState(true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & {
        connection?: EventTarget & { saveData?: boolean };
      }
    ).connection;
    const preference = () => setMode(motion.matches || connection?.saveData ? "static" : "enabled");
    const visibility = () => setHidden(document.hidden);
    preference();
    visibility();
    motion.addEventListener("change", preference);
    connection?.addEventListener("change", preference);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      motion.removeEventListener("change", preference);
      connection?.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setInView(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [mode]);

  const running = mode === "enabled" && !paused && !hidden && inView && !failed;
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    let cancelled = false;
    if (running) {
      void element.play().catch(() => {
        if (!cancelled) setPaused(true);
      });
    } else {
      element.pause();
    }
    return () => {
      cancelled = true;
      element.pause();
    };
  }, [running, mode]);

  return (
    <>
      {mode === "enabled" && !failed && (
        <video
          ref={video}
          data-testid="airport-hero-video"
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={() => setReady(true)}
          onError={() => {
            setFailed(true);
            setReady(false);
          }}
          className={`pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[58%_center] transition-opacity duration-700 motion-reduce:transition-none sm:object-center ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {mode === "enabled" && !failed && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="absolute bottom-3 left-4 rounded-full border-navy-foreground/30 bg-overlay/70 text-navy-foreground hover:bg-overlay hover:text-navy-foreground sm:left-6"
          aria-label={paused ? "Play airport animation" : "Pause airport animation"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          {paused ? "Play" : "Pause"}
        </Button>
      )}
    </>
  );
}
