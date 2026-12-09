import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";

import { gsap, ScrollTrigger, useGSAP } from "@/animations/gsap";
import { prefersReducedMotion } from "@/animations/useReducedMotion";
import { Ball } from "@/components/football/icons";
import { StatusPill } from "@/components/ui/StatusPill";
import { cardImages, PlayerCard, strengths } from "@/features/players/PlayerCard";
import { clubColours, inkOn } from "@/lib/clubs";
import { timeAgo } from "@/lib/format";
import { api } from "@/services/api";
import type { PlayerDetail, PlayerSummary } from "@/types/api";

const POOL = 100;
const MIN_MINUTES = 600;
const SEEN_KEY = "pitchside.walkout.seen";

// Tunnel geometry in percent of the stage: mouth centre x, half width, top, bottom, card centre y.
const GEOMETRY = {
  wide: { vx: 69, mw: 17, mt: 10, mb: 90, cy: 50 },
  narrow: { vx: 50, mw: 31, mt: 9, mb: 60, cy: 33 },
};

const seenBefore = () => {
  try { return sessionStorage.getItem(SEEN_KEY) === "1"; } catch { return false; }
};
const markSeen = () => {
  try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode: the full intro plays again, which is fine */ }
};

function draw(pool: PlayerSummary[], avoid?: string): PlayerSummary | undefined {
  const options = pool.filter((p) => p.player_id !== avoid);
  return options[Math.floor(Math.random() * options.length)];
}

const ordinal = (n: number) => {
  const r = n % 100;
  return `${n}${r >= 11 && r <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th"}`;
};

/** The best thing about this player's season: their strongest per-90 rank in their position. */
function headline(p: PlayerDetail): { value: string; label: string } {
  const [best] = strengths(p, 1);
  if (best && p.profile) {
    return { value: ordinal(Math.round(best.percentile)), label: `percentile for ${best.label.toLowerCase()}, per 90, among ${p.profile.position_name.toLowerCase()}s` };
  }
  return { value: String(p.minutes ?? 0), label: "minutes this season" };
}

/** The flare tells you how big the pull is before the clues do, read from the recorded value. */
function flare(p?: PlayerDetail): string {
  const value = p?.market_value_eur ?? 0;
  return value >= 60e6 ? "#ffd400" : value >= 25e6 ? "#e8eef4" : "#e7a96b";
}

function measureStage() {
  if (typeof window === "undefined") return { wide: true, card: 340 };
  const wide = window.innerWidth >= 1024;
  const card = wide
    ? Math.min(400, (window.innerHeight * 0.62) / 1.4, window.innerWidth * 0.28)
    : Math.min(window.innerWidth * 0.52, window.innerHeight * 0.3);
  return { wide, card: Math.round(Math.max(180, card)) };
}

/** Card size and tunnel layout, kept in step with the window after a resize or a rotate. */
function useStage() {
  const [stage, setStage] = useState(measureStage);
  useEffect(() => {
    let timer = 0;
    const onResize = () => { window.clearTimeout(timer); timer = window.setTimeout(() => setStage(measureStage()), 150); };
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("resize", onResize); window.clearTimeout(timer); };
  }, []);
  return stage;
}

/** Ceiling lights and wall seams drawn in true perspective toward the mouth, so the tunnel has depth. */
function TunnelLines({ wide }: { wide: boolean }) {
  const { vx, mw, mt, mb } = wide ? GEOMETRY.wide : GEOMETRY.narrow;
  const depths = wide ? [0.3, 0.52, 0.72] : [0.55, 0.78];
  return (
    <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      {depths.map((f) => {
        const xl = f * (vx - mw);
        const xr = 100 - f * (100 - (vx + mw));
        const top = f * mt;
        const floor = 100 - f * (100 - mb);
        const w = (xr - xl) * 0.16;
        const mid = (xl + xr) / 2;
        return (
          <g key={f}>
            <path d={`M${xl} ${top}V${floor}M${xr} ${top}V${floor}`} stroke="#fff" strokeOpacity={0.05 + f * 0.05} vectorEffect="non-scaling-stroke" />
            <rect x={mid - w / 2} y={top + 0.3 * (1 - f)} width={w} height={0.25 + 0.4 * (1 - f)} fill="#fff4cf" opacity={0.5 + f * 0.35} />
          </g>
        );
      })}
    </svg>
  );
}

/** What you see through the mouth: floodlit haze falling onto the pitch. Light and geometry only. */
function Stadium() {
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="absolute inset-x-0 top-0 h-[46%]" style={{ background: "linear-gradient(180deg, #1d3326 0%, #7fa588 70%, #cfe8c9 100%)" }} />
      <div className="grass absolute inset-x-0 bottom-0 h-[54%]" />
      <div className="absolute inset-x-0 bottom-0 h-[54%]" style={{ background: "linear-gradient(180deg, rgb(235 250 225 / 0.45), transparent 55%, rgb(3 6 4 / 0.25))" }} />
      <svg className="absolute inset-x-0 bottom-0 h-[54%] w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#fff" strokeOpacity="0.85">
        <path d="M0 8H100M50 8V100" vectorEffect="non-scaling-stroke" strokeWidth="2" />
        <ellipse cx="50" cy="52" rx="20" ry="22" vectorEffect="non-scaling-stroke" strokeWidth="2" />
      </svg>
    </div>
  );
}

function LiveMark() {
  const sources = useQuery({ queryKey: ["sources"], queryFn: api.dataSources });
  const fpl = sources.data?.find((s) => s.source_id === "fpl");
  if (!fpl) return null;
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-sm">
      <StatusPill status={fpl.status} />
      <span className="text-white/75 max-sm:hidden">Checked {timeAgo(fpl.last_success_at).toLowerCase()}</span>
    </p>
  );
}

/** Clue type that always fits: sized from its longest word, so "CENTRE-BACK" never clips on a phone. */
function ClueWords({ text, max }: { text: string; max: string }) {
  const words = text.split(" ");
  const longest = Math.max(...words.map((w) => w.length));
  return (
    <span className="block px-5 text-center" style={{ fontSize: `min(${max}, calc((100vw - 40px) / ${(longest * 0.86).toFixed(2)}))` }}>
      {words.map((w) => <span key={w} className="block whitespace-nowrap">{w}</span>)}
    </span>
  );
}

/**
 * The homepage opens like a pack. A sealed pack shakes and bursts, three clues land one after
 * another (position, club, the player's best rank), then the card walks out of the tunnel. Every
 * visit draws a different real player; "Open another pack" draws again. Scrolling walks you
 * through the mouth and out onto the pitch, where the rest of the page begins.
 */
/** Resolves once the browser has a quiet moment, so heavy setup lands before an animation, not during it. */
const idle = () => new Promise<void>((resolve) => {
  if ("requestIdleCallback" in window) window.requestIdleCallback(() => resolve(), { timeout: 700 });
  else globalThis.setTimeout(resolve, 200);
});

export function PackWalkout({ onSettled }: { onSettled?: () => void }) {
  const root = useRef<HTMLElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const { wide, card } = useStage();
  const [run, setRun] = useState(0);
  const [pickId, setPickId] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const pool = useQuery({
    queryKey: ["walkout-pool"],
    queryFn: () => api.players({ min_minutes: MIN_MINUTES, sort: "minutes", limit: POOL }),
    select: (page) => page.items.filter((p) => p.position_group),
  });
  const detail = useQuery({ queryKey: ["player", pickId], queryFn: () => api.player(pickId!), enabled: Boolean(pickId) });

  useEffect(() => {
    if (!pickId && pool.data?.length) setPickId(draw(pool.data)?.player_id);
  }, [pool.data, pickId]);
  useEffect(() => {
    if (pool.isError || detail.isError || (pool.data && pool.data.length === 0)) setFailed(true);
  }, [pool.isError, pool.data, detail.isError]);

  // Until a player is ready the headline waits with the pack. Opacity only, so screen readers still have it.
  useGSAP(
    () => {
      if (prefersReducedMotion() || failed) return;
      gsap.set(gsap.utils.selector(root)(".copy > *"), { opacity: 0, y: 24 });
    },
    { scope: root, dependencies: [failed] },
  );

  const player = detail.data;
  // The card's font, art and WebGL are set up while the sealed pack floats (that float runs off the
  // main thread), and the reveal starts only once that work is done, so nothing stalls mid-animation.
  const [readyId, setReadyId] = useState<string>();
  useEffect(() => {
    if (!player) return;
    let live = true;
    void cardImages(player).then(idle).then(idle).then(() => { if (live) setReadyId(player.player_id); });
    return () => { live = false; };
  }, [player]);
  const ready = Boolean(player) && readyId === player?.player_id;
  useEffect(() => {
    if (failed || prefersReducedMotion()) onSettled?.();
  }, [failed, onSettled]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (!player || !ready) return;
      if (prefersReducedMotion()) {
        gsap.set(q(".pack, .clue, .flash"), { autoAlpha: 0 });
        gsap.set(q(".beam"), { opacity: 0.16 });
        return;
      }
      const first = run === 0;
      const hold = first && !seenBefore() ? 0.5 : 0.25;
      setPlaying(true);
      gsap.set(q(".card-walk"), { autoAlpha: 0, scale: 0.2, y: -40 });
      // Opacity, not visibility: a hidden clue is never drawn, so its giant type would first draw mid-reveal.
      gsap.set(q(".clue"), { opacity: 0 });
      gsap.set(q(".pack"), { autoAlpha: 1, scale: 0.55, rotationY: -30, y: 40 });
      gsap.set(q(".pack-sheen"), { xPercent: -160 });

      const tl = gsap.timeline({ onComplete: () => { setPlaying(false); markSeen(); onSettled?.(); } });
      timeline.current = tl;
      tl.to(q(".pack"), { scale: 1, rotationY: 0, y: 0, duration: 0.5, ease: "expo.out" })
        // The pack shakes once, a sheen crosses the foil, and it bursts in the colour of the pull.
        .to(q(".pack"), { keyframes: [{ rotation: -5 }, { rotation: 5 }, { rotation: -3 }, { rotation: 0 }], duration: 0.36, ease: "none" })
        .to(q(".pack-sheen"), { xPercent: 160, duration: 0.5, ease: "power2.inOut" }, "<")
        .addLabel("burst")
        .to(q(".flash"), { keyframes: [{ opacity: 0.8, duration: 0.07 }, { opacity: 0, duration: 0.55 }] }, "burst")
        .to(q(".pack"), { scale: 1.6, autoAlpha: 0, duration: 0.3, ease: "power2.in" }, "burst")
        .fromTo(q(".beam"), { opacity: 0 }, { opacity: 0.65, duration: 0.25 }, "burst");

      // Three clues, each landing hard and leaving upward: position, club, the player's best rank.
      for (const id of ["pos", "club", "stat"]) {
        const clue = q(`.clue-${id}`);
        tl.fromTo(clue, { opacity: 0, scale: 1.35, y: 0 }, { opacity: 1, scale: 1, duration: 0.32, ease: "expo.out" });
        if (id === "club") tl.fromTo(q(".clue-band"), { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "expo.out" }, "<");
        tl.to(clue, { opacity: 0, y: -48, duration: 0.22, ease: "power2.in" }, `+=${hold}`);
      }

      // The walk: the card comes out of the haze in the mouth of the tunnel while the grass runs past.
      tl.addLabel("walk")
        .to(q(".card-walk"), { autoAlpha: 1, scale: 1, y: 0, duration: 1, ease: "power3.out" }, "walk")
        .to(q(".beam"), { opacity: 0.16, duration: 1.2 }, "walk+=0.3");
      if (first) tl.to(q(".copy > *"), { opacity: 1, y: 0, stagger: 0.07, duration: 0.55, ease: "expo.out" }, "walk+=0.35");
    },
    { scope: root, dependencies: [player?.player_id, run, ready], revertOnUpdate: true },
  );

  // Scrolling walks through the mouth: the tunnel opens around you until the pitch fills the screen.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const { vx, mw, mt, mb } = wide ? GEOMETRY.wide : GEOMETRY.narrow;
      // Enough zoom that the mouth covers every edge: its bottom must pass the screen's bottom, its sides the sides.
      const origin = mt + (mb - mt) * 0.88;
      const scale = Math.max((100 - origin) / (mb - origin), origin / (origin - mt), Math.max(vx, 100 - vx) / mw) * 1.1;
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current, start: "top top", end: "+=100%", pin: true, scrub: 0.5, refreshPriority: 1,
          // Scrolling during the intro means the visitor wants the page, so finish the reveal first.
          onUpdate: (self) => { if (self.progress > 0.02) timeline.current?.progress(1); },
        },
      })
        // Aimed low in the mouth, at the pitch, so the screen ends on grass that runs into the next section.
        .to(q(".tunnel"), { scale, transformOrigin: `${vx}% ${origin}%` }, 0)
        .to(q(".hero-fg"), { autoAlpha: 0, y: -120 }, 0);
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [wide], revertOnUpdate: true },
  );

  // A failed load still leaves a working hero: the headline and both ways in.
  useGSAP(
    () => {
      if (!failed) return;
      const q = gsap.utils.selector(root);
      gsap.set(q(".copy > *"), { opacity: 1, y: 0 });
      gsap.set(q(".pack"), { autoAlpha: 0 });
    },
    { scope: root, dependencies: [failed] },
  );

  const skip = () => timeline.current?.progress(1);
  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && skip();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playing]);

  const { contextSafe } = useGSAP({ scope: root });
  const another = contextSafe(() => {
    if (playing || !pool.data?.length) return;
    const next = draw(pool.data, pickId)?.player_id;
    if (!next) return;
    if (prefersReducedMotion()) { setPickId(next); setRun((r) => r + 1); return; }
    gsap.to(gsap.utils.selector(root)(".card-walk"), {
      scale: 0.2, y: -40, autoAlpha: 0, duration: 0.4, ease: "power2.in",
      onComplete: () => { setPickId(next); setRun((r) => r + 1); },
    });
  });

  const g = wide ? GEOMETRY.wide : GEOMETRY.narrow;
  const vars = { "--vx": `${g.vx}%`, "--mw": `${g.mw}%`, "--mt": `${g.mt}%`, "--mb": `${g.mb}%`, "--cy": `${g.cy}%`, "--flare": flare(player) } as CSSProperties;
  const [main, trim] = clubColours(player?.tla ?? "");
  const stat = player ? headline(player) : null;

  return (
    <section ref={root} aria-labelledby="hero-title" style={vars} className="on-grass relative h-dvh min-h-[40rem] overflow-hidden bg-[#050806] text-white">
      {/* The tunnel: roof, walls and floor close on the mouth, and the stadium shows through it. */}
      <div aria-hidden className="tunnel pointer-events-none absolute inset-0">
        <div className="absolute overflow-hidden" style={{ left: "calc(var(--vx) - var(--mw))", right: "calc(100% - var(--vx) - var(--mw))", top: "var(--mt)", bottom: "calc(100% - var(--mb))" }}>
          <Stadium />
        </div>
        <div className="floor grass absolute inset-0" style={{ clipPath: "polygon(calc(var(--vx) - var(--mw)) var(--mb), calc(var(--vx) + var(--mw)) var(--mb), 100% 100%, 0 100%)" }}>
          <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgb(3 6 4 / 0.85), rgb(3 6 4 / 0.2))" }} />
        </div>
        <div className="absolute inset-0" style={{ clipPath: "polygon(0 0, calc(var(--vx) - var(--mw)) var(--mt), calc(var(--vx) - var(--mw)) var(--mb), 0 100%)", background: "linear-gradient(90deg, #020302, #141c17)" }} />
        <div className="absolute inset-0" style={{ clipPath: "polygon(100% 0, 100% 100%, calc(var(--vx) + var(--mw)) var(--mb), calc(var(--vx) + var(--mw)) var(--mt))", background: "linear-gradient(270deg, #020302, #141c17)" }} />
        <div className="absolute inset-0" style={{ clipPath: "polygon(0 0, 100% 0, calc(var(--vx) + var(--mw)) var(--mt), calc(var(--vx) - var(--mw)) var(--mt))", background: "linear-gradient(180deg, #010201, #0e1511)" }} />
        <TunnelLines wide={wide} />
        {[-1, 1].map((side) => (
          <div
            key={side}
            className="beam absolute h-[130vh] w-[60vw] opacity-0 will-change-[opacity]"
            style={{
              left: `calc(var(--vx) + ${side} * var(--mw))`, top: "var(--mt)", transformOrigin: "50% 0%",
              transform: `translateX(-50%) rotate(${side * -20}deg)`,
              // Soft edges come from wide colour stops, not a blur filter, which would repaint every frame.
              background: "conic-gradient(at 50% 0%, transparent 164deg, color-mix(in srgb, var(--flare) 18%, transparent) 171deg, color-mix(in srgb, var(--flare) 60%, transparent) 180deg, color-mix(in srgb, var(--flare) 18%, transparent) 189deg, transparent 196deg)",
            }}
          />
        ))}
        <div className="flash absolute inset-0 opacity-0 will-change-[opacity]" style={{ background: "var(--flare)" }} />
      </div>

      <header className="relative z-30 flex items-center justify-between gap-4 px-5 py-5 sm:px-[5.5vw]">
        <span className="display text-xl normal-case">Pitchside</span>
        <div className="flex items-center gap-4">
          <LiveMark />
          {playing && (
            <button type="button" onClick={skip} className="btn-ghost !min-h-10 !border-white/50 !px-4 text-sm hover:bg-white hover:!text-[#0f1512]">
              Skip intro
            </button>
          )}
        </div>
      </header>

      {/* The sealed pack, in the mouth of the tunnel. */}
      <div aria-hidden className="pack absolute z-10 will-change-transform -translate-x-1/2 -translate-y-1/2 [perspective:900px]" style={{ left: "var(--vx)", top: "var(--cy)", width: card * 0.82 }}>
        <div className="walkout-float relative aspect-[5/7] overflow-hidden rounded-[14px] bg-[#082a18] shadow-[0_24px_48px_rgb(0_0_0_/_0.55)]" style={{ border: "1px solid color-mix(in srgb, var(--flare) 55%, transparent)" }}>
          <div className="absolute inset-3 rounded-[8px] border border-white/15" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <Ball size={Math.round(card * 0.2)} />
            <span className="display text-lg normal-case">Pitchside</span>
            <span className="text-xs text-white/70">Matchday pack</span>
          </div>
          <div className="pack-sheen absolute inset-y-0 w-1/2 -skew-x-12" style={{ background: "linear-gradient(90deg, transparent, rgb(255 255 255 / 0.35), transparent)" }} />
        </div>
      </div>

      {/* The clues. Each fills the screen for a beat before the next one lands. */}
      {player && stat && (
        <div aria-hidden className="pointer-events-none absolute inset-0 z-20">
          <div className="clue will-change-[transform,opacity] clue-pos display absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0">
            <ClueWords text={(player.profile?.position_name ?? player.position ?? "").toUpperCase()} max="11rem" />
          </div>
          <div className="clue will-change-[transform,opacity] clue-club absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0">
            <div className="clue-band display origin-left py-[4vh]" style={{ background: main, color: inkOn(main), boxShadow: `inset 0 -10px 0 ${trim}` }}>
              <ClueWords text={player.tla} max="13rem" />
            </div>
          </div>
          <div className="clue will-change-[transform,opacity] clue-stat absolute inset-x-0 top-1/2 -translate-y-1/2 px-5 opacity-0">
            {/* A stadium scoreboard: lit digits on a black panel, the label underneath. */}
            <div className="mx-auto w-fit rounded-[12px] border-4 border-[#1b1f1d] bg-[#050706] px-[4vw] py-[2vh]">
              <p className="led text-center text-[clamp(4rem,14vw,12rem)] leading-none">{stat.value}</p>
            </div>
            <p className="mx-auto mt-4 max-w-[36rem] text-center text-lg font-medium text-white/85">{stat.label}</p>
          </div>
        </div>
      )}

      <div className="hero-fg pointer-events-none absolute inset-0 z-10">
        {/* The card, standing in the mouth of the tunnel against the lit pitch. */}
        <div className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "var(--vx)", top: "var(--cy)" }}>
          <div className="card-walk will-change-transform">{player && <PlayerCard key={player.player_id} player={player} width={card} />}</div>
        </div>

        <div className="copy pointer-events-auto absolute inset-x-5 bottom-[5vh] sm:left-[5.5vw] sm:right-auto sm:max-w-[46rem] lg:bottom-[9vh]">
          {/* index.html paints only the night ground before the app loads; the headline arrives with the walk-out. */}
          <h1 id="hero-title" aria-label="The game has a data side." className="display whitespace-nowrap text-[clamp(2.2rem,4.5vw,5.2rem)]">
            <span aria-hidden className="block">THE GAME HAS</span>
            <span aria-hidden className="block">A DATA SIDE.</span>
          </h1>
          <p className="mt-4 max-w-[34rem] text-lg font-medium leading-snug text-white/90">
            Premier League predictions, player comparisons and values, each one showing how it was worked out
          </p>
          <p className="mt-3 min-h-6 max-w-[34rem] text-sm text-white/75" aria-live="polite">
            {player && pool.data ? `${player.name} walked out of the ${pool.data.length} players with the most minutes this season` : ""}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/app" className="btn-primary">Open the dashboard</Link>
            <button type="button" onClick={another} disabled={playing || !ready} className="btn-ghost !border-white/70 hover:bg-white hover:!text-[#0f1512] disabled:opacity-50">
              Open another pack
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
