import { pathToFileURL } from "node:url";

export const controlHz = 50;
export const phases = Object.freeze([
  Object.freeze({ name: "settle", duration: 1, forward: 0, yaw: 0 }),
  Object.freeze({ name: "walk", duration: 3, forward: 0.15, yaw: 0 }),
  Object.freeze({ name: "pause", duration: 1, forward: 0, yaw: 0 }),
  Object.freeze({ name: "turn", duration: 2, forward: 0, yaw: Math.PI / 4 }),
  Object.freeze({ name: "stop", duration: 2, forward: 0, yaw: 0 }),
]);

export function commandAtTick(tick) {
  if (!Number.isSafeInteger(tick) || tick < 0) throw new RangeError("tick must be a non-negative integer");
  let boundary = 0;
  for (const phase of phases) {
    boundary += phase.duration * controlHz;
    if (tick < boundary) return { phase: phase.name, forward: phase.forward, lateral: 0, yaw: phase.yaw, done: false };
  }
  return { phase: "complete", forward: 0, lateral: 0, yaw: 0, done: true };
}

export function timeline() {
  const ticks = phases.reduce((sum, phase) => sum + phase.duration * controlHz, 0);
  return Array.from({ length: ticks + 1 }, (_, tick) => ({ tick, time: tick / controlHz, ...commandAtTick(tick) }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log("tick,time_s,phase,forward_m_s,lateral_m_s,yaw_rad_s,done");
  for (const c of timeline()) console.log([c.tick,c.time,c.phase,c.forward,c.lateral,c.yaw,c.done].join(","));
}
