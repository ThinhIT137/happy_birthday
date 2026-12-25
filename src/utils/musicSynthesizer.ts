interface MelodyNote {
  readonly frequency: number;
  readonly durationSec: number;
}

/**
 * Gentle music-box arrangement of "Happy Birthday" in F major so the experience
 * plays warm audio out of the box even without an external MP3 file.
 */
const HAPPY_BIRTHDAY_MELODY: readonly MelodyNote[] = [
  { frequency: 261.63, durationSec: 0.36 }, // C4
  { frequency: 261.63, durationSec: 0.24 }, // C4
  { frequency: 293.66, durationSec: 0.58 }, // D4
  { frequency: 261.63, durationSec: 0.58 }, // C4
  { frequency: 349.23, durationSec: 0.58 }, // F4
  { frequency: 329.63, durationSec: 1.05 }, // E4

  { frequency: 261.63, durationSec: 0.36 }, // C4
  { frequency: 261.63, durationSec: 0.24 }, // C4
  { frequency: 293.66, durationSec: 0.58 }, // D4
  { frequency: 261.63, durationSec: 0.58 }, // C4
  { frequency: 392.0, durationSec: 0.58 }, // G4
  { frequency: 349.23, durationSec: 1.05 }, // F4

  { frequency: 261.63, durationSec: 0.36 }, // C4
  { frequency: 261.63, durationSec: 0.24 }, // C4
  { frequency: 523.25, durationSec: 0.58 }, // C5
  { frequency: 440.0, durationSec: 0.58 }, // A4
  { frequency: 349.23, durationSec: 0.58 }, // F4
  { frequency: 329.63, durationSec: 0.58 }, // E4
  { frequency: 293.66, durationSec: 1.05 }, // D4

  { frequency: 466.16, durationSec: 0.36 }, // Bb4
  { frequency: 466.16, durationSec: 0.24 }, // Bb4
  { frequency: 440.0, durationSec: 0.58 }, // A4
  { frequency: 349.23, durationSec: 0.58 }, // F4
  { frequency: 392.0, durationSec: 0.58 }, // G4
  { frequency: 349.23, durationSec: 1.25 }, // F4
];

export class MusicBoxSynthesizer {
  private audioCtx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private noteIndex = 0;

  public start(): void {
    if (this.isPlaying || typeof window === "undefined") {
      return;
    }

    const AudioContextCtor =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextCtor) {
      return;
    }

    if (!this.audioCtx) {
      this.audioCtx = new AudioContextCtor();
    }
    if (this.audioCtx.state === "suspended") {
      void this.audioCtx.resume();
    }

    this.isPlaying = true;
    this.scheduleNextNote();
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public dispose(): void {
    this.stop();
    if (this.audioCtx) {
      void this.audioCtx.close();
      this.audioCtx = null;
    }
  }

  private scheduleNextNote(): void {
    if (!this.isPlaying || !this.audioCtx) {
      return;
    }

    const note =
      HAPPY_BIRTHDAY_MELODY[this.noteIndex % HAPPY_BIRTHDAY_MELODY.length];
    this.playBellTone(note.frequency, note.durationSec);
    this.noteIndex = (this.noteIndex + 1) % HAPPY_BIRTHDAY_MELODY.length;

    this.timerId = window.setTimeout(() => {
      this.scheduleNextNote();
    }, note.durationSec * 1000);
  }

  private playBellTone(frequency: number, durationSec: number): void {
    if (!this.audioCtx) {
      return;
    }
    const now = this.audioCtx.currentTime;
    const oscPrimary = this.audioCtx.createOscillator();
    const oscHarmonic = this.audioCtx.createOscillator();
    const gainNode = this.audioCtx.createGain();

    oscPrimary.type = "sine";
    oscPrimary.frequency.setValueAtTime(frequency, now);

    oscHarmonic.type = "triangle";
    oscHarmonic.frequency.setValueAtTime(frequency * 2, now);

    const harmonicGain = this.audioCtx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.085, now + 0.025);
    gainNode.gain.exponentialRampToValueAtTime(
      0.0001,
      now + Math.max(durationSec * 1.15, 0.35),
    );

    oscPrimary.connect(gainNode);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(gainNode);
    gainNode.connect(this.audioCtx.destination);

    oscPrimary.start(now);
    oscHarmonic.start(now);

    const stopAt = now + Math.max(durationSec * 1.2, 0.4);
    oscPrimary.stop(stopAt);
    oscHarmonic.stop(stopAt);
  }
}
