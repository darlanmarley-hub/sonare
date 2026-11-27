import { CacheStorage, Soundfont } from 'smplr';
import type { Exercise, InstrumentId, TimeSignatureId } from '../music/types';

const SOUNDFONT_MAP: Record<InstrumentId, string> = {
  clarinet: 'clarinet',
  alto_sax: 'alto_sax',
  tenor_sax: 'tenor_sax',
  trumpet: 'trumpet',
  flute: 'flute',
  trombone: 'trombone',
  euphonium: 'french_horn',
};

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function getMetronomeConfig(timeSig: TimeSignatureId): {
  clicksPerBar: number;
  quarterBeatsPerClick: number;
} {
  switch (timeSig) {
    case '4/4':
      return { clicksPerBar: 4, quarterBeatsPerClick: 1 };
    case '3/4':
      return { clicksPerBar: 3, quarterBeatsPerClick: 1 };
    case '2/4':
      return { clicksPerBar: 2, quarterBeatsPerClick: 1 };
    case '6/8':
      return { clicksPerBar: 2, quarterBeatsPerClick: 1.5 }; // dotted quarter pulse
  }
}

export interface PlaybackCallbacks {
  onNoteActive?: (measureIdx: number, noteIdx: number) => void;
  onCountIn?: (beat: number, totalBeats: number) => void;
  onFinish?: () => void;
}

export interface SequencePlaybackCallbacks {
  onNoteActive?: (exerciseIdx: number, measureIdx: number, noteIdx: number) => void;
  onCountIn?: (beat: number, totalBeats: number) => void;
  onFinish?: () => void;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timers: number[] = [];
  private activeNodes: AudioNode[] = [];

  // Real SoundFont instruments cache
  private soundfonts = new Map<InstrumentId, Soundfont>();
  private soundfontReady = new Map<InstrumentId, boolean>();
  private loadingPromises = new Map<InstrumentId, Promise<void>>();

  // Drone state
  private droneOsc: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private droneActive = false;

  public preloadInstrument(instrumentId: InstrumentId): Promise<void> {
    if (this.soundfontReady.get(instrumentId)) {
      return Promise.resolve();
    }
    const existing = this.loadingPromises.get(instrumentId);
    if (existing) {
      return existing;
    }

    const ctx = this.ensureContext();
    const sfName = SOUNDFONT_MAP[instrumentId] ?? 'clarinet';
    let storage: CacheStorage | undefined;
    try {
      if (typeof caches !== 'undefined') {
        storage = new CacheStorage('sonare-soundfonts-v1');
      }
    } catch {
      storage = undefined;
    }

    const sf = new Soundfont(ctx, {
      instrument: sfName,
      kit: 'MusyngKite',
      volume: 110,
      ...(storage ? { storage } : {}),
    });

    this.soundfonts.set(instrumentId, sf);

    const promise = sf.ready
      .then(() => {
        this.soundfontReady.set(instrumentId, true);
      })
      .catch(() => {
        // Fallback to synth if offline or CDN unavailable
        this.soundfontReady.set(instrumentId, false);
      });

    this.loadingPromises.set(instrumentId, promise);
    return promise;
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public stopPlayback() {
    this.isPlaying = false;
    for (const t of this.timers) {
      window.clearTimeout(t);
    }
    this.timers = [];
    for (const node of this.activeNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // ignore already stopped
      }
    }
    this.activeNodes = [];
    for (const sf of this.soundfonts.values()) {
      try {
        sf.stop();
      } catch {
        // ignore
      }
    }
  }

  private playClick(when: number, accented: boolean) {
    const ctx = this.ensureContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(accented ? 1200 : 880, when);

    gain.gain.setValueAtTime(0.001, when);
    gain.gain.exponentialRampToValueAtTime(accented ? 0.25 : 0.14, when + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(when);
    osc.stop(when + 0.06);
    this.activeNodes.push(osc, gain);
  }

  private playWindNote(
    when: number,
    durationSec: number,
    midi: number,
    instrumentId: InstrumentId,
    articulation?: string
  ) {
    const effectiveDur =
      articulation === 'staccato'
        ? Math.min(durationSec * 0.5, 0.22)
        : durationSec * 0.92;

    const sf = this.soundfonts.get(instrumentId);
    if (sf && this.soundfontReady.get(instrumentId)) {
      const velocity = articulation === 'accent' ? 115 : 95;
      sf.start({
        note: midi,
        time: when,
        duration: effectiveDur,
        velocity,
      });
      return;
    }

    const ctx = this.ensureContext();
    const freq = midiToFreq(midi);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, when);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, when);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.15, when);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(2800, freq * 4.5), when);

    const peak = articulation === 'accent' ? 0.26 : 0.2;

    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.linearRampToValueAtTime(peak, when + 0.025);
    gain.gain.setValueAtTime(peak * 0.85, when + Math.max(0.03, effectiveDur - 0.04));
    gain.gain.exponentialRampToValueAtTime(0.0001, when + effectiveDur);

    osc1.connect(filter);
    osc2.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(when);
    osc2.start(when);
    osc1.stop(when + effectiveDur + 0.02);
    osc2.stop(when + effectiveDur + 0.02);

    this.activeNodes.push(osc1, osc2, subGain, filter, gain);
  }

  public startPlayback(
    exercise: Exercise,
    bpm: number,
    options: {
      metronomeEnabled: boolean;
      playAudioNotes: boolean;
      countIn: boolean;
    },
    callbacks: PlaybackCallbacks
  ) {
    this.stopPlayback();
    const ctx = this.ensureContext();
    this.isPlaying = true;
    void this.preloadInstrument(exercise.instrument.id);

    const secPerQuarter = 60 / bpm;
    const metro = getMetronomeConfig(exercise.timeSignature);
    const startTime = ctx.currentTime + 0.08;
    let cursorSec = startTime;

    // 1. Optional count-in
    if (options.countIn) {
      const clickDurSec = metro.quarterBeatsPerClick * secPerQuarter;
      for (let c = 0; c < metro.clicksPerBar; c++) {
        const clickTime = cursorSec + c * clickDurSec;
        this.playClick(clickTime, c === 0);
        const delayMs = Math.max(0, (clickTime - ctx.currentTime) * 1000);
        const timer = window.setTimeout(() => {
          if (this.isPlaying) {
            callbacks.onCountIn?.(c + 1, metro.clicksPerBar);
          }
        }, delayMs);
        this.timers.push(timer);
      }
      cursorSec += metro.clicksPerBar * clickDurSec;
    }

    // 2. Schedule metronome for all measures
    if (options.metronomeEnabled) {
      const clickDurSec = metro.quarterBeatsPerClick * secPerQuarter;
      const totalBars = exercise.measures.length;
      for (let m = 0; m < totalBars; m++) {
        for (let c = 0; c < metro.clicksPerBar; c++) {
          const clickTime =
            cursorSec + (m * metro.clicksPerBar + c) * clickDurSec;
          this.playClick(clickTime, c === 0);
        }
      }
    }

    // 3. Schedule notes
    let noteOffsetSec = cursorSec;
    exercise.measures.forEach((measure, mIdx) => {
      measure.notes.forEach((note, nIdx) => {
        const durSec = note.beats * secPerQuarter;
          if (!note.isRest && options.playAudioNotes) {
            this.playWindNote(
              noteOffsetSec,
              durSec,
              note.concertMidi,
              exercise.instrument.id,
              note.articulation
            );
          }

        const delayMs = Math.max(0, (noteOffsetSec - ctx.currentTime) * 1000);
        const timer = window.setTimeout(() => {
          if (this.isPlaying) {
            callbacks.onNoteActive?.(mIdx, nIdx);
          }
        }, delayMs);
        this.timers.push(timer);

        noteOffsetSec += durSec;
      });
    });

    // 4. Finish callback
    const totalDelayMs = Math.max(0, (noteOffsetSec - ctx.currentTime) * 1000 + 80);
    const finishTimer = window.setTimeout(() => {
      if (this.isPlaying) {
        this.isPlaying = false;
        callbacks.onFinish?.();
      }
    }, totalDelayMs);
    this.timers.push(finishTimer);
  }

  public startSequencePlayback(
    exercises: Exercise[],
    bpm: number,
    options: {
      metronomeEnabled: boolean;
      playAudioNotes: boolean;
      countIn: boolean;
    },
    callbacks: SequencePlaybackCallbacks
  ) {
    this.stopPlayback();
    if (exercises.length === 0) return;

    const ctx = this.ensureContext();
    this.isPlaying = true;
    void this.preloadInstrument(exercises[0].instrument.id);

    const secPerQuarter = 60 / bpm;
    const firstMetro = getMetronomeConfig(exercises[0].timeSignature);
    const startTime = ctx.currentTime + 0.08;
    let cursorSec = startTime;

    // 1. Optional count-in once at the start
    if (options.countIn) {
      const clickDurSec = firstMetro.quarterBeatsPerClick * secPerQuarter;
      for (let c = 0; c < firstMetro.clicksPerBar; c++) {
        const clickTime = cursorSec + c * clickDurSec;
        this.playClick(clickTime, c === 0);
        const delayMs = Math.max(0, (clickTime - ctx.currentTime) * 1000);
        const timer = window.setTimeout(() => {
          if (this.isPlaying) {
            callbacks.onCountIn?.(c + 1, firstMetro.clicksPerBar);
          }
        }, delayMs);
        this.timers.push(timer);
      }
      cursorSec += firstMetro.clicksPerBar * clickDurSec;
    }

    // 2. Schedule every exercise continuously
    let noteOffsetSec = cursorSec;
    exercises.forEach((ex, exIdx) => {
      const metro = getMetronomeConfig(ex.timeSignature);
      const clickDurSec = metro.quarterBeatsPerClick * secPerQuarter;

      if (options.metronomeEnabled) {
        for (let m = 0; m < ex.measures.length; m++) {
          for (let c = 0; c < metro.clicksPerBar; c++) {
            const clickTime =
              noteOffsetSec + (m * metro.clicksPerBar + c) * clickDurSec;
            this.playClick(clickTime, c === 0);
          }
        }
      }

      ex.measures.forEach((measure, mIdx) => {
        measure.notes.forEach((note, nIdx) => {
          const durSec = note.beats * secPerQuarter;
          if (!note.isRest && options.playAudioNotes) {
            this.playWindNote(
              noteOffsetSec,
              durSec,
              note.concertMidi,
              ex.instrument.id,
              note.articulation
            );
          }

          const delayMs = Math.max(0, (noteOffsetSec - ctx.currentTime) * 1000);
          const timer = window.setTimeout(() => {
            if (this.isPlaying) {
              callbacks.onNoteActive?.(exIdx, mIdx, nIdx);
            }
          }, delayMs);
          this.timers.push(timer);

          noteOffsetSec += durSec;
        });
      });
    });

    // 3. Finish callback
    const totalDelayMs = Math.max(0, (noteOffsetSec - ctx.currentTime) * 1000 + 80);
    const finishTimer = window.setTimeout(() => {
      if (this.isPlaying) {
        this.isPlaying = false;
        callbacks.onFinish?.();
      }
    }, totalDelayMs);
    this.timers.push(finishTimer);
  }

  public startDrone(concertMidi: number) {
    this.stopDrone();
    const ctx = this.ensureContext();
    const freq = midiToFreq(concertMidi);

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 3, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.15);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    this.droneOsc = osc;
    this.droneGain = gain;
    this.droneActive = true;
  }

  public stopDrone() {
    if (this.droneOsc && this.droneGain && this.ctx) {
      try {
        this.droneGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.08);
        this.droneOsc.stop(this.ctx.currentTime + 0.1);
      } catch {
        // ignore
      }
    }
    this.droneOsc = null;
    this.droneGain = null;
    this.droneActive = false;
  }

  public isDronePlaying(): boolean {
    return this.droneActive;
  }

  public playBip(isUp: boolean) {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(isUp ? 920 : 720, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
  }
}

export const soundEngine = new SoundEngine();
