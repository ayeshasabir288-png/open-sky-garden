import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Pause, Play } from "lucide-react";
import chauffeur from "@/assets/arrival/arrival-meet-and-greet.webp";
import { Button } from "@/components/ui/button";
import styles from "./FrankfurtHero.module.css";

export function FrankfurtHero() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      aria-label="Frankfurt airport arrival experience"
      data-paused={paused}
      className={`${styles["hero"]} relative isolate overflow-hidden bg-navy text-navy-foreground`}
    >
      <div className={styles["parallax"]}>
        <img
          src={chauffeur}
          alt="Illustrative chauffeur welcoming travellers in a glass airport arrivals hall, not actual Frankfurt Airport footage"
          width={1200}
          height={800}
          fetchPriority="high"
          className={styles["image"]}
        />
      </div>
      <div className={`${styles["overlay"]} absolute inset-0`} aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 pb-36 pt-32 sm:px-6 md:pb-40 md:pt-40">
        <div className="max-w-2xl lg:max-w-[42rem]">
          <p
            className={`${styles["entrance"]} text-xs font-bold uppercase tracking-[0.2em] text-primary-bright sm:text-sm`}
          >
            ARRIVE IN COMFORT. TRAVEL IN STYLE.
          </p>
          <h1
            className={`${styles["entrance"]} mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl`}
          >
            Frankfurt Airport Taxi &amp;{" "}
            <span className="text-primary-bright">Chauffeur Service</span>
          </h1>
          <p
            className={`${styles["description"]} mt-6 max-w-xl text-lg leading-8 text-navy-foreground/90 sm:text-xl`}
          >
            From the arrivals hall to your final destination, enjoy a private journey designed
            around your comfort, schedule and travel needs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-7">
              <a href="#book">
                Plan Your Journey <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-navy-foreground/50 bg-transparent px-7 text-navy-foreground hover:bg-navy-foreground/10 hover:text-navy-foreground"
            >
              <Link to="/" hash="fleet">
                Explore Our Fleet
              </Link>
            </Button>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <p className="text-xs text-navy-foreground/80">
              Illustrative airport welcome — not photographed at Frankfurt Airport
            </p>
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              className={`${styles["control"]} inline-flex items-center gap-2 rounded-full border border-navy-foreground/40 px-3 py-2 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring`}
            >
              {paused ? (
                <Play className="h-3 w-3" aria-hidden />
              ) : (
                <Pause className="h-3 w-3" aria-hidden />
              )}
              {paused ? "Play hero motion" : "Pause hero motion"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
