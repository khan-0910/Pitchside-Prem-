import italicFont from "@fontsource-variable/archivo/files/archivo-latin-wdth-italic.woff2?url";
import normalFont from "@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2?url";
import { useEffect, useState } from "react";

import { useReducedMotion } from "@/animations/useReducedMotion";
import HoloCard from "@/components/reactbits/HoloCard";
import { clubColours, inkOn } from "@/lib/clubs";
import { euros, initials } from "@/lib/format";
import type { PlayerDetail } from "@/types/api";

const W = 320;
const H = 448;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// A card is drawn as an SVG image, and an image cannot reach the page's fonts, so Archivo travels inside it.
let fonts: Promise<string> | null = null;
// FileReader encodes off the main thread, so a card never stalls the walk-out while its font loads.
const base64 = async (url: string) => {
  const blob = await (await fetch(url)).blob();
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
  return dataUrl.slice(dataUrl.indexOf(",") + 1);
};
const face = (style: string, data: string) =>
  `@font-face{font-family:Card;font-style:${style};font-weight:100 900;font-stretch:62.5% 125%;src:url(data:font/woff2;base64,${data}) format("woff2")}`;
export const cardFonts = () =>
  (fonts ??= Promise.all([base64(normalFont), base64(italicFont)])
    .then(([normal, italic]) => face("normal", normal) + face("italic", italic))
    .catch(() => ""));

const svg = (body: string, css: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Card, Archivo, sans-serif"><style>${css}</style>${body}</svg>`)}`;
const stat = (n: number | null | undefined, d = 0) => (n == null ? "–" : n.toFixed(d));

// Percentiles rank raw values, so for these a high rank is not a strength: leave them out.
const NOT_STRENGTHS = new Set(["xgc", "goals_conceded", "yellow_cards"]);
const SHORT: Record<string, string> = {
  xg: "xG", xa: "xA", goals: "GOALS", assists: "ASSISTS", threat: "THREAT", creativity: "CREATIVITY",
  influence: "INFLUENCE", tackles: "TACKLES", cbi: "CLR BLK INT", recoveries: "RECOVERIES", bps: "BONUS PTS", saves: "SAVES",
};
const per90 = (v: number) => (v >= 10 ? v.toFixed(0) : v >= 1 ? v.toFixed(1) : v.toFixed(2));

/** What this player is best at for their position, strongest first, from their per-90 percentiles. */
export function strengths(p: PlayerDetail, n: number) {
  return [...(p.profile?.radar ?? [])].filter((a) => !NOT_STRENGTHS.has(a.stat)).sort((a, b) => b.percentile - a.percentile).slice(0, n);
}

/** Front: the club's shirt colours, the player, and this season's observed numbers. */
function front(p: PlayerDetail, css: string): string {
  const [main, trim] = clubColours(p.tla);
  const ink = inkOn(main);
  // A defender's card leads with tackles and clearances, a forward's with xG and threat: per 90, strongest first.
  const best = strengths(p, 4).map((a): [string, string] => [`${SHORT[a.stat] ?? a.label.toUpperCase()} /90`, per90(a.per90)]);
  const rows: [string, string][] = best.length === 4
    ? [...best, ["MIN", stat(p.minutes)], ["VALUE", p.market_value_eur ? euros(p.market_value_eur) : "–"]]
    : [["MIN", stat(p.minutes)], ["G", stat(p.goals)], ["A", stat(p.assists)], ["xG", stat(p.xg, 1)], ["xA", stat(p.xa, 1)], ["VALUE", p.market_value_eur ? euros(p.market_value_eur) : "–"]];
  return svg(`
    <rect width="${W}" height="${H}" fill="#0f1512"/>
    <rect x="10" y="10" width="${W - 20}" height="${H - 20}" rx="10" fill="${main}"/>
    <path d="M10 250 L${W - 10} 200 V${H - 20} a10 10 0 0 1 -10 10 H20 a10 10 0 0 1 -10 -10Z" fill="#0f1512" opacity=".88"/>
    <text x="26" y="52" fill="${ink}" font-size="34" font-weight="900" font-style="italic" font-stretch="125%">${esc(p.tla)}</text>
    <text x="26" y="76" fill="${ink}" font-size="15" font-weight="700" opacity=".85">${esc((p.profile?.position_name ?? p.position ?? "").toUpperCase())}</text>
    <circle cx="${W - 66}" cy="132" r="52" fill="${trim}" opacity=".9"/>
    <text x="${W - 66}" y="147" text-anchor="middle" fill="${inkOn(trim)}" font-size="40" font-weight="900" font-style="italic" font-stretch="115%">${esc(initials(p.name))}</text>
    <text x="26" y="${p.name.length > 18 ? 268 : 272}" fill="#fff" font-size="${p.name.length > 18 ? 21 : 26}" font-weight="900">${esc(p.name)}</text>
    <text x="26" y="296" fill="#ffd400" font-size="14" font-weight="700">${esc(p.profile?.role ?? p.team)}</text>
    ${rows.map(([k, v], i) => {
      const x = 26 + (i % 3) * 96, y = 340 + Math.floor(i / 3) * 56;
      return `<text x="${x}" y="${y}" fill="#fff" font-size="${k === "VALUE" ? 19 : 24}" font-weight="900">${esc(v)}</text><text x="${x}" y="${y + 18}" fill="#9fb3a6" font-size="${k.length > 10 ? 8.5 : 10}" font-weight="700" letter-spacing="0.6">${esc(k)}</text>`;
    }).join("")}
  `, css);
}

/** Back: where the player ranks in their position, per 90 minutes. */
function back(p: PlayerDetail, css: string): string {
  const radar = (p.profile?.radar ?? []).slice(0, 7);
  return svg(`
    <rect width="${W}" height="${H}" rx="14" fill="#0f1512"/>
    <text x="24" y="44" fill="#ffd400" font-size="15" font-weight="800" letter-spacing="1">PER 90, PERCENTILE</text>
    <text x="24" y="66" fill="#9fb3a6" font-size="12">Against ${esc(p.profile?.position_name?.toLowerCase() ?? "their position")}s this season</text>
    ${radar.length === 0 ? `<text x="24" y="120" fill="#fff" font-size="15">Not enough minutes for a profile</text>` : radar.map((a, i) => {
      const y = 104 + i * 46, w = Math.max(4, (a.percentile / 100) * 200);
      return `<text x="24" y="${y}" fill="#fff" font-size="14" font-weight="700">${esc(a.label)}</text>
        <rect x="24" y="${y + 8}" width="200" height="10" rx="5" fill="#26302b"/>
        <rect x="24" y="${y + 8}" width="${w}" height="10" rx="5" fill="${a.percentile >= 70 ? "#38c172" : "#b9c1bb"}"/>
        <text x="${W - 24}" y="${y + 18}" text-anchor="end" fill="#fff" font-size="16" font-weight="900">${a.percentile.toFixed(0)}</text>`;
    }).join("")}
    <text x="24" y="${H - 22}" fill="#9fb3a6" font-size="11">Tap to flip back</text>
  `, css);
}

const built = new Map<string, Promise<{ front: string; back: string }>>();
/**
 * Both faces of a player's card, with the font inside, built and decoded once. Decoding is the slow
 * part, so callers can await this before starting an animation that shows the card.
 */
export function cardImages(player: PlayerDetail) {
  let job = built.get(player.player_id);
  if (!job) {
    job = cardFonts().then(async (css) => {
      const images = { front: front(player, css), back: back(player, css) };
      await Promise.all([images.front, images.back].map((src) => { const img = new Image(); img.src = src; return typeof img.decode === "function" ? img.decode().catch(() => undefined) : undefined; }));
      return images;
    });
    built.set(player.player_id, job);
  }
  return job;
}

/** A collectible card for the player. It tilts and catches the light; a tap flips it. */
export function PlayerCard({ player, width = 220 }: { player: PlayerDetail; width?: number }) {
  const reduced = useReducedMotion();
  const [images, setImages] = useState<{ id: string; front: string; back: string } | null>(null);
  useEffect(() => {
    let live = true;
    void cardImages(player).then((faces) => { if (live) setImages({ id: player.player_id, ...faces }); });
    return () => { live = false; };
  }, [player]);
  if (!images || images.id !== player.player_id) return <div style={{ width, height: Math.round(width * 1.4) }} />;
  // Without motion the card stays still, but it keeps its full size and stats.
  if (reduced) return <img src={images.front} width={width} height={Math.round(width * 1.4)} alt={`${player.name} card`} className="block rounded-[14px]" />;
  return (
    <HoloCard
      image={images.front}
      backImage={images.back}
      alt={`${player.name} card. Press to flip to per 90 rankings.`}
      preset="shards"
      intensity={0.3}
      width={width}
      tiltMax={12}
    />
  );
}
