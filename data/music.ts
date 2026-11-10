export type KaraokeTrack = {
  title: string;
  artist: string;
  bpm: number;
  tagline: string;
  audioSrc: string;
  durationSeconds: number;
  durationLabel: string;
  lyrics: { start: number; text: string }[];
};

// No track or audio asset is included in this repository. Add a licensed
// track here to enable the existing player on the hidden /music route.
export const secretTrack: KaraokeTrack | null = null;
