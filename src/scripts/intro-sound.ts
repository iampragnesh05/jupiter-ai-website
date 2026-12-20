/**
 * Intro sound (Web Audio). Created only inside the "with sound" click (or the sound toggle),
 * so no sound file is ever fetched otherwise.
 */
const BASE = '/sounds/jupiter-sounds/';

export type SoundName =
  | 'key-1'
  | 'key-2'
  | 'key-3'
  | 'key-4'
  | 'key-space'
  | 'universe'
  | 'dot-land'
  | 'planet-arrive';

export const KEY_SOUNDS: SoundName[] = ['key-1', 'key-2', 'key-3', 'key-4', 'key-space'];
export const STORY_SOUNDS: SoundName[] = ['universe', 'dot-land', 'planet-arrive'];

const KEY_VOLUME = 0.5;
export const STORY_VOLUME = 0.8;

type AudioContextCtor = typeof AudioContext;

export class IntroSound {
  private readonly ctx: AudioContext;
  private readonly master: GainNode;
  private readonly buffers = new Map<SoundName, AudioBuffer>();
  private readonly loading = new Map<SoundName, Promise<void>>();
  private readonly active = new Set<AudioBufferSourceNode>();
  private lastKey = 0;
  private closeWhenIdle = false;
  muted = false;
  closed = false;

  /** Call inside a click handler. Returns null if Web Audio is unavailable. */
  static create(): IntroSound | null {
    const Ctor: AudioContextCtor | undefined =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: AudioContextCtor }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      return new IntroSound(new Ctor());
    } catch {
      return null;
    }
  }

  private constructor(ctx: AudioContext) {
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.connect(ctx.destination);
    void ctx.resume();
  }

  load(names: SoundName[]): Promise<void> {
    return Promise.all(
      names.map((name) => {
        let job = this.loading.get(name);
        if (!job) {
          job = fetch(`${BASE}${name}.mp3`)
            .then((r) => {
              if (!r.ok) throw new Error(`${name}: ${r.status}`);
              return r.arrayBuffer();
            })
            .then((data) => this.ctx.decodeAudioData(data))
            .then((buffer) => {
              this.buffers.set(name, buffer);
            })
            .catch(() => {
              /* a missing sound never blocks the intro */
            });
          this.loading.set(name, job);
        }
        return job;
      }),
    ).then(() => undefined);
  }

  has(name: SoundName): boolean {
    return this.buffers.has(name);
  }

  /** Plays at once. Returns false if the sound is not ready. */
  play(name: SoundName, volume: number, onEnded?: () => void): boolean {
    const buffer = this.buffers.get(name);
    if (this.closed || !buffer) return false;
    const src = this.ctx.createBufferSource();
    const gain = this.ctx.createGain();
    gain.gain.value = volume;
    src.buffer = buffer;
    src.connect(gain).connect(this.master);
    src.onended = () => {
      this.active.delete(src);
      onEnded?.();
      if (this.closeWhenIdle && this.active.size === 0) this.close();
    };
    this.active.add(src);
    src.start();
    return true;
  }

  /** A random key-1 to key-4, never the same twice in a row, with a small volume change. */
  key() {
    let i: number;
    do {
      i = 1 + Math.floor(Math.random() * 4);
    } while (i === this.lastKey);
    this.lastKey = i;
    this.play(`key-${i}` as SoundName, KEY_VOLUME * (0.85 + Math.random() * 0.3));
  }

  space() {
    this.play('key-space', KEY_VOLUME * (0.9 + Math.random() * 0.2));
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (!this.closed) this.master.gain.setValueAtTime(muted ? 0 : 1, this.ctx.currentTime);
  }

  stopAll() {
    for (const src of this.active) {
      src.onended = null;
      try {
        src.stop();
      } catch {
        /* already stopped */
      }
    }
    this.active.clear();
  }

  suspend() {
    if (!this.closed) void this.ctx.suspend();
  }

  resume() {
    if (!this.closed) void this.ctx.resume();
  }

  /** Close once everything that is playing has finished. */
  closeAfterLast() {
    if (this.active.size === 0) this.close();
    else this.closeWhenIdle = true;
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    this.stopAll();
    void this.ctx.close();
  }
}
