/**
 * Morse code Web Audio playback — client-only.
 * Dot=1, dash=3, element gap=1, letter gap=3, word gap=7 units.
 */

import { expandMorseToToneEvents, type MorseToneEvent } from './calculation';
import { PLAYBACK_UNIT_MS, type PlaybackSpeed } from './types';

const TONE_HZ = 600;

type AudioContextConstructor = typeof AudioContext;

function getAudioContextCtor(): AudioContextConstructor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    AudioContext?: AudioContextConstructor;
    webkitAudioContext?: AudioContextConstructor;
  };
  return w.AudioContext ?? w.webkitAudioContext ?? null;
}

export function isMorseAudioSupported(): boolean {
  return getAudioContextCtor() != null;
}

export type MorsePlaybackStatus =
  | 'idle'
  | 'playing'
  | 'paused'
  | 'unsupported'
  | 'error';

export class MorsePlayer {
  private ctx: AudioContext | null = null;
  private gain: GainNode | null = null;
  private abort = false;
  private paused = false;
  private pauseResolve: (() => void) | null = null;
  private runId = 0;
  private eventIndex = 0;
  private events: MorseToneEvent[] = [];
  private unitMs = PLAYBACK_UNIT_MS.normal;
  private activeOsc: OscillatorNode | null = null;
  private status: MorsePlaybackStatus = 'idle';
  private onStatus?: (s: MorsePlaybackStatus) => void;

  setStatusListener(listener: (s: MorsePlaybackStatus) => void) {
    this.onStatus = listener;
  }

  getStatus(): MorsePlaybackStatus {
    return this.status;
  }

  private setStatus(s: MorsePlaybackStatus) {
    this.status = s;
    this.onStatus?.(s);
  }

  private ensureContext(): AudioContext | null {
    const Ctor = getAudioContextCtor();
    if (!Ctor) {
      this.setStatus('unsupported');
      return null;
    }
    if (!this.ctx) {
      this.ctx = new Ctor();
      this.gain = this.ctx.createGain();
      this.gain.gain.value = 0.15;
      this.gain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  async play(morse: string, speed: PlaybackSpeed): Promise<void> {
    if (!isMorseAudioSupported()) {
      this.setStatus('unsupported');
      return;
    }
    await this.stopInternal(false);
    this.events = expandMorseToToneEvents(morse);
    if (this.events.length === 0) {
      this.setStatus('idle');
      return;
    }
    this.unitMs = PLAYBACK_UNIT_MS[speed];
    this.eventIndex = 0;
    this.abort = false;
    this.paused = false;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        this.setStatus('error');
        return;
      }
    }
    const id = ++this.runId;
    this.setStatus('playing');
    await this.runLoop(id);
  }

  pause(): void {
    if (this.status !== 'playing') return;
    this.paused = true;
    this.stopOscillator();
    this.setStatus('paused');
  }

  async resume(): Promise<void> {
    if (this.status !== 'paused') return;
    this.paused = false;
    this.pauseResolve?.();
    this.pauseResolve = null;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        this.setStatus('error');
        return;
      }
    }
    this.setStatus('playing');
  }

  async stop(): Promise<void> {
    await this.stopInternal(true);
  }

  dispose(): void {
    void this.stopInternal(true);
    if (this.ctx) {
      void this.ctx.close().catch(() => undefined);
      this.ctx = null;
      this.gain = null;
    }
    this.onStatus = undefined;
  }

  private async stopInternal(resetIndex: boolean): Promise<void> {
    this.abort = true;
    this.paused = false;
    this.pauseResolve?.();
    this.pauseResolve = null;
    this.stopOscillator();
    this.runId += 1;
    if (resetIndex) this.eventIndex = 0;
    this.setStatus('idle');
  }

  private stopOscillator() {
    if (this.activeOsc) {
      try {
        this.activeOsc.stop();
      } catch {
        // already stopped
      }
      try {
        this.activeOsc.disconnect();
      } catch {
        // ignore
      }
      this.activeOsc = null;
    }
  }

  private waitWhilePaused(): Promise<void> {
    if (!this.paused) return Promise.resolve();
    return new Promise((resolve) => {
      this.pauseResolve = resolve;
    });
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => {
      window.setTimeout(resolve, ms);
    });
  }

  private async runLoop(id: number): Promise<void> {
    const ctx = this.ctx;
    const gain = this.gain;
    if (!ctx || !gain) return;

    while (this.eventIndex < this.events.length) {
      if (id !== this.runId || this.abort) return;
      await this.waitWhilePaused();
      if (id !== this.runId || this.abort) return;

      const event = this.events[this.eventIndex]!;
      const durationMs = event.units * this.unitMs;

      if (event.kind === 'tone') {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = TONE_HZ;
        osc.connect(gain);
        this.activeOsc = osc;
        const start = ctx.currentTime;
        osc.start(start);
        osc.stop(start + durationMs / 1000);
        await this.sleep(durationMs);
        this.stopOscillator();
      } else {
        await this.sleep(durationMs);
      }

      this.eventIndex += 1;
    }

    if (id === this.runId && !this.abort) {
      this.eventIndex = 0;
      this.setStatus('idle');
    }
  }
}
