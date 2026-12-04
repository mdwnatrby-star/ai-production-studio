/**
 * Deterministic keyframe sampler. No timers, random numbers or requestAnimationFrame:
 * the same clip + frame always returns the same pose.
 */
export function ease(progress, name = "linear") {
  const t = Math.max(0, Math.min(1, progress));
  if (name === "easeIn") return t * t;
  if (name === "easeOut") return 1 - (1 - t) * (1 - t);
  if (name === "easeInOut") return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  if (name === "smooth") return t * t * (3 - 2 * t);
  return t;
}

export function sampleTrack(keys, frame) {
  if (!Array.isArray(keys) || keys.length === 0) return 0;
  const ordered = [...keys].sort((a, b) => a.frame - b.frame);
  if (frame <= ordered[0].frame) return ordered[0].value;
  const last = ordered[ordered.length - 1];
  if (frame >= last.frame) return last.value;
  for (let i = 0; i < ordered.length - 1; i++) {
    const a = ordered[i], b = ordered[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const p = ease((frame - a.frame) / (b.frame - a.frame), b.easing || a.easing || "linear");
      return a.value + (b.value - a.value) * p;
    }
  }
  return last.value;
}

export function evaluateClip(clip, requestedFrame) {
  if (!clip || !Array.isArray(clip.tracks)) throw new TypeError("Clip must contain a tracks array");
  const duration = Number(clip.durationInFrames);
  if (!Number.isInteger(duration) || duration < 1) throw new RangeError("durationInFrames must be a positive integer");
  const frame = clip.loop ? ((requestedFrame % duration) + duration) % duration : Math.max(0, Math.min(duration - 1, requestedFrame));
  const result = {};
  for (const track of clip.tracks) {
    const [character, joint] = String(track.target).split(".");
    if (!character || !joint || !track.property) throw new Error(`Invalid track target: ${track.target}`);
    result[character] ||= {root: {}, joints: {}};
    const bucket = joint === "root" ? result[character].root : (result[character].joints[joint] ||= {});
    bucket[track.property] = sampleTrack(track.keys, frame);
  }
  return {frame, characters: result};
}
