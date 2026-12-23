// Splits the individuals of a species between "live" and "journeys of the past", and keeps the journeys of the silent ones.
import { haversine } from "./tracks.mjs";

const DAY = 86400; // seconds
export const MAX_SILENCE = 30 * DAY; // an individual silent for longer moves to "Grandi viaggi del passato"
const MAX_POINTS = 2500; // per archived individual: beyond this the oldest points go away
const MAX_ARCHIVED = 12; // individuals shown in the "past" card, besides those of a fixed dataset

function journey(tag, name, pts) {
  // continuous longitudes, so the line doesn't break at the 180° meridian
  let prev = null;
  const points = pts.map(([t, la, lo]) => {
    if (prev !== null) { while (lo - prev > 180) lo -= 360; while (lo - prev < -180) lo += 360; }
    prev = lo;
    return [t, la, +lo.toFixed(4)];
  });
  let km = 0;
  for (let i = 1; i < points.length; i++) km += haversine(points[i - 1][1], points[i - 1][2], points[i][1], points[i][2]);
  return { tag, name, points, km: Math.round(km), start: points[0][0], end: points[points.length - 1][0] };
}

/**
 * The live download only covers the last weeks, so whoever stops transmitting slowly disappears from it.
 * The archive joins one download to the next: this way the whole journey is still there when the individual falls silent.
 * @param {object[]} archive  individuals saved so far
 * @param {object[]} shown    individuals of the new download
 * @param {Map} [byInd]       raw download (tag -> positions): individuals left out by `maxInd` are still transmitting
 */
export function mergeArchive(archive, shown, byInd = new Map()) {
  const out = new Map(archive.map((i) => [i.tag, i]));
  for (const i of shown) {
    const old = out.get(i.tag)?.points.filter((p) => p[0] < i.start) || [];
    out.set(i.tag, { ...journey(i.tag, i.name, [...old, ...i.points].slice(-MAX_POINTS)), seen: i.end });
  }
  for (const [tag, i] of out) {
    let seen = i.seen || i.end;
    for (const [t] of byInd.get(tag) || []) if (t > seen) seen = t;
    if (seen !== i.seen) out.set(tag, { ...i, seen });
  }
  return [...out.values()];
}

/**
 * @param {object[]} recent   individuals of the last live download
 * @param {object[]} archive  see mergeArchive
 * @param {object[]} fixed    individuals of a dataset saved on disk (public/data)
 * @param {number} now        epoch seconds
 */
export function splitTracks(recent, archive, fixed, now) {
  const live = recent.filter((i) => now - i.end <= MAX_SILENCE);
  const taken = new Set(live.map((i) => i.tag));
  const add = (list, silentFor) => list.filter((i) => {
    if (taken.has(i.tag) || now - Math.max(i.end, i.seen || 0) <= silentFor(i)) return false;
    taken.add(i.tag);
    return true;
  });
  const downloaded = new Set(recent.map((i) => i.tag));
  // in the last days before the limit too few positions are left in the download: don't let the individual vanish meanwhile
  const archived = add([...archive].sort((x, y) => y.end - x.end), (i) => (downloaded.has(i.tag) ? MAX_SILENCE : MAX_SILENCE - 5 * DAY)).slice(0, MAX_ARCHIVED);
  const past = [...archived, ...add(recent, () => MAX_SILENCE), ...add(fixed, () => MAX_SILENCE)];
  // two individuals of different years may have been given the same name
  const used = new Map();
  return { live, past: past.map(({ seen, ...i }) => {
    const n = (used.get(i.name) || 0) + 1;
    used.set(i.name, n);
    return n > 1 ? { ...i, name: `${i.name} ${n}` } : i;
  }) };
}
