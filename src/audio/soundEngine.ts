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
    case '2/2':
      return { clicksPerBar: 2, quarterBeatsPerClick: 2 };
    case '6/8':
      return { clicksPerBar: 2, quarterBeatsPerClick: 1.5 }; // dotted quarter pulse
  }
}

export interface PlaybackCallbacks {
  onNoteActive?: (measureIdx: number, noteIdx: number) => void;
  onCountIn?: (beat: number, totalBeats: number) => void;
  onProgress?: (currentBeat: number) => void;
  onFinish?: () => void;
}

export interface SequencePlaybackCallbacks {
  onNoteActive?: (exerciseIdx: number, measureIdx: number, noteIdx: number) => void;
  onCountIn?: (beat: number, totalBeats: number) => void;
  onProgress?: (currentBeat: number) => void;
  onFinish?: () => void;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timers: number[] = [];
  private activeNodes: AudioNode[] = [];
  private rafId: number | null = null;

  // Real SoundFont instruments cache
  private soundfonts = new Map<InstrumentId, Soundfont>();
  private soundfontReady = new Map<InstrumentId, boolean>();
  private loadingPromises = new Map<InstrumentId, Promise<void>>();

  // Drone state
  private droneOsc: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private droneActive = false;
  private metronomeBoost = false;
  private metronomeBusGain: GainNode | null = null;
  private metronomeCompressor: DynamicsCompressorNode | null = null;

  private getMetronomeBus(ctx: AudioContext): GainNode {
    if (!this.metronomeBusGain || !this.metronomeCompressor) {
      const bus = ctx.createGain();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.setValueAtTime(-12, ctx.currentTime);
      comp.knee.setValueAtTime(12, ctx.currentTime);
      comp.ratio.setValueAtTime(6, ctx.currentTime);
      comp.attack.setValueAtTime(0.001, ctx.currentTime);
      comp.release.setValueAtTime(0.05, ctx.currentTime);

      bus.gain.setValueAtTime(this.metronomeBoost ? 3.2 : 1.0, ctx.currentTime);
      bus.connect(comp);
      comp.connect(ctx.destination);

      this.metronomeBusGain = bus;
      this.metronomeCompressor = comp;
    }
    return this.metronomeBusGain;
  }

  public setMetronomeBoost(enabled: boolean): void {
    this.metronomeBoost = enabled;
    if (this.ctx && this.metronomeBusGain) {
      this.metronomeBusGain.gain.setValueAtTime(
        enabled ? 3.2 : 1.0,
        this.ctx.currentTime
      );
    }
  }

  public getAudioContext(): AudioContext {
    return this.ensureContext();
  }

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
        // Allow retry on next play if offline or CDN temporarily unavailable
        this.soundfontReady.set(instrumentId, false);
        this.loadingPromises.delete(instrumentId);
        this.soundfonts.delete(instrumentId);
      });

    this.loadingPromises.set(instrumentId, promise);
    return promise;
  }

  public async preloadAllInstruments(
    onProgress?: (loaded: number, total: number) => void
  ): Promise<{ loaded: number; total: number }> {
    const ids = Object.keys(SOUNDFONT_MAP) as InstrumentId[];
    let completed = 0;
    onProgress?.(0, ids.length);
    for (const id of ids) {
      try {
        await this.preloadInstrument(id);
      } catch {
        // continue with remaining instruments
      }
      completed += 1;
      onProgress?.(completed, ids.length);
    }
    const readyCount = ids.filter((id) => this.soundfontReady.get(id)).length;
    return { loaded: readyCount, total: ids.length };
  }

  private async preparePlayback(
    ctx: AudioContext,
    instrumentId: InstrumentId,
    playAudioNotes: boolean
  ): Promise<boolean> {
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        // ignore resume error
      }
    }
    if (playAudioNotes && !this.soundfontReady.get(instrumentId)) {
      await Promise.race([
        this.preloadInstrument(instrumentId),
        new Promise<void>((resolve) => window.setTimeout(resolve, 4000)),
      ]);
    }
    return this.isPlaying;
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
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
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

    osc.type = this.metronomeBoost ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(accented ? 1200 : 880, when);

    const peak = accented ? 0.25 : 0.14;
    gain.gain.setValueAtTime(0.001, when);
    gain.gain.exponentialRampToValueAtTime(peak, when + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.055);

    osc.connect(gain);
    gain.connect(this.getMetronomeBus(ctx));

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

  private startProgressLoop(
    ctx: AudioContext,
    musicStartSec: number,
    startAtBeat: number,
    totalBeats: number,
    secPerQuarter: number,
    timeline: { startBeat: number; endBeat: number; key: string; fire: () => void }[],
    onProgress?: (currentBeat: number) => void,
    onFinish?: () => void
  ) {
    let cursorIdx = 0;
    while (
      cursorIdx < timeline.length &&
      timeline[cursorIdx].endBeat <= startAtBeat + 0.001
    ) {
      cursorIdx++;
    }
    let lastFiredKey = '';
    const remainingSec = Math.max(0, (totalBeats - startAtBeat) * secPerQuarter);

    const tick = () => {
      if (!this.isPlaying) return;
      const elapsedSec = ctx.currentTime - musicStartSec;
      const currentBeat =
        elapsedSec <= 0
          ? startAtBeat
          : Math.min(totalBeats, startAtBeat + elapsedSec / secPerQuarter);

      if (elapsedSec >= 0) {
        while (
          cursorIdx < timeline.length - 1 &&
          currentBeat >= timeline[cursorIdx].endBeat - 0.001
        ) {
          cursorIdx++;
        }
        const active = timeline[cursorIdx];
        if (
          active &&
          currentBeat >= active.startBeat - 0.001 &&
          active.key !== lastFiredKey
        ) {
          lastFiredKey = active.key;
          active.fire();
        }
      }

      onProgress?.(currentBeat);

      if (elapsedSec >= remainingSec + 0.08) {
        this.stopPlayback();
        onFinish?.();
        return;
      }

      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  public async startPlayback(
    exercise: Exercise,
    bpm: number,
    options: {
      metronomeEnabled: boolean;
      playAudioNotes: boolean;
      countIn: boolean;
      startAtBeat?: number;
    },
    callbacks: PlaybackCallbacks
  ) {
    this.stopPlayback();
    const ctx = this.ensureContext();
    this.isPlaying = true;
    if (!(await this.preparePlayback(ctx, exercise.instrument.id, options.playAudioNotes))) {
      return;
    }

    const startAtBeat = Math.max(0, Math.min(options.startAtBeat ?? 0, exercise.totalBeats));
    const secPerQuarter = 60 / bpm;
    const metro = getMetronomeConfig(exercise.timeSignature);
    const startTime = ctx.currentTime + 0.12;
    let cursorSec = startTime;

    // 1. Optional count-in (only when starting from the beginning)
    if (options.countIn && startAtBeat === 0) {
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

    const musicStartSec = cursorSec;

    // 2. Schedule metronome for remaining beats
    if (options.metronomeEnabled) {
      const firstClickBeat =
        Math.ceil(startAtBeat / metro.quarterBeatsPerClick) *
        metro.quarterBeatsPerClick;
      for (
        let b = firstClickBeat;
        b < exercise.totalBeats - 0.001;
        b += metro.quarterBeatsPerClick
      ) {
        const clickTime = musicStartSec + (b - startAtBeat) * secPerQuarter;
        const barBeats = metro.clicksPerBar * metro.quarterBeatsPerClick;
        const isDownbeat = Math.abs(b % barBeats) < 0.001;
        this.playClick(clickTime, isDownbeat);
      }
    }

    // 3. Schedule notes from startAtBeat (sustaining tied same-pitch notes)
    const flatNotes: {
      mIdx: number;
      nIdx: number;
      note: Exercise['measures'][0]['notes'][0];
      startBeat: number;
      endBeat: number;
    }[] = [];
    let beatCursor = 0;
    exercise.measures.forEach((measure, mIdx) => {
      measure.notes.forEach((note, nIdx) => {
        flatNotes.push({ mIdx, nIdx, note, startBeat: beatCursor, endBeat: beatCursor + note.beats });
        beatCursor += note.beats;
      });
    });

    for (let i = 0; i < flatNotes.length; i++) {
      const item = flatNotes[i];
      if (item.endBeat <= startAtBeat + 0.001) continue;

      const prev = i > 0 ? flatNotes[i - 1] : null;
      const isTiedFromPrev =
        !item.note.isRest &&
        prev !== null &&
        !prev.note.isRest &&
        prev.note.concertMidi === item.note.concertMidi &&
        (item.note.tieFromPrevBar || (prev.note.slurStart && item.note.slurEnd)) &&
        prev.endBeat > startAtBeat + 0.001;

      const effectiveStartBeat = Math.max(item.startBeat, startAtBeat);
      const noteWhen = musicStartSec + (effectiveStartBeat - startAtBeat) * secPerQuarter;

      if (!item.note.isRest && options.playAudioNotes && !isTiedFromPrev) {
        let totalEndBeat = item.endBeat;
        let j = i + 1;
        while (j < flatNotes.length) {
          const nextItem = flatNotes[j];
          const prevItem = flatNotes[j - 1];
          const continues =
            !nextItem.note.isRest &&
            nextItem.note.concertMidi === item.note.concertMidi &&
            (nextItem.note.tieFromPrevBar || (prevItem.note.slurStart && nextItem.note.slurEnd));
          if (!continues) break;
          totalEndBeat = nextItem.endBeat;
          j++;
        }
        const durSec = (totalEndBeat - effectiveStartBeat) * secPerQuarter;
        this.playWindNote(
          noteWhen,
          durSec,
          item.note.concertMidi,
          exercise.instrument.id,
          item.note.articulation
        );
      }

    }

    const timeline = flatNotes.map((item) => ({
      startBeat: item.startBeat,
      endBeat: item.endBeat,
      key: `${item.mIdx}-${item.nIdx}`,
      fire: () => callbacks.onNoteActive?.(item.mIdx, item.nIdx),
    }));

    this.startProgressLoop(
      ctx,
      musicStartSec,
      startAtBeat,
      exercise.totalBeats,
      secPerQuarter,
      timeline,
      callbacks.onProgress,
      callbacks.onFinish
    );
  }

  public async startSequencePlayback(
    exercises: Exercise[],
    bpm: number,
    options: {
      metronomeEnabled: boolean;
      playAudioNotes: boolean;
      countIn: boolean;
      startAtBeat?: number;
    },
    callbacks: SequencePlaybackCallbacks
  ) {
    this.stopPlayback();
    if (exercises.length === 0) return;

    const totalBeats = exercises.reduce((sum, ex) => sum + ex.totalBeats, 0);
    const startAtBeat = Math.max(0, Math.min(options.startAtBeat ?? 0, totalBeats));

    const ctx = this.ensureContext();
    this.isPlaying = true;
    if (!(await this.preparePlayback(ctx, exercises[0].instrument.id, options.playAudioNotes))) {
      return;
    }

    const secPerQuarter = 60 / bpm;
    const firstMetro = getMetronomeConfig(exercises[0].timeSignature);
    const startTime = ctx.currentTime + 0.12;
    let cursorSec = startTime;

    // 1. Optional count-in once at the start
    if (options.countIn && startAtBeat === 0) {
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

    const musicStartSec = cursorSec;
    const timeline: { startBeat: number; endBeat: number; key: string; fire: () => void }[] = [];

    // 2. Schedule every exercise continuously
    let beatCursor = 0;
    exercises.forEach((ex, exIdx) => {
      const exStartBeat = beatCursor;
      const metro = getMetronomeConfig(ex.timeSignature);

      if (options.metronomeEnabled) {
        const exEndBeat = exStartBeat + ex.totalBeats;
        for (
          let localBeat = 0;
          localBeat < ex.totalBeats - 0.001;
          localBeat += metro.quarterBeatsPerClick
        ) {
          const globalBeat = exStartBeat + localBeat;
          if (globalBeat < startAtBeat - 0.001) continue;
          if (globalBeat >= exEndBeat) break;
          const clickTime = musicStartSec + (globalBeat - startAtBeat) * secPerQuarter;
          const barBeats = metro.clicksPerBar * metro.quarterBeatsPerClick;
          const isDownbeat = Math.abs(localBeat % barBeats) < 0.001;
          this.playClick(clickTime, isDownbeat);
        }
      }

      const flatExNotes: {
        mIdx: number;
        nIdx: number;
        note: Exercise['measures'][0]['notes'][0];
        startBeat: number;
        endBeat: number;
      }[] = [];
      ex.measures.forEach((measure, mIdx) => {
        measure.notes.forEach((note, nIdx) => {
          flatExNotes.push({ mIdx, nIdx, note, startBeat: beatCursor, endBeat: beatCursor + note.beats });
          beatCursor += note.beats;
        });
      });

      for (let i = 0; i < flatExNotes.length; i++) {
        const item = flatExNotes[i];
        if (item.endBeat <= startAtBeat + 0.001) continue;

        const prev = i > 0 ? flatExNotes[i - 1] : null;
        const isTiedFromPrev =
          !item.note.isRest &&
          prev !== null &&
          !prev.note.isRest &&
          prev.note.concertMidi === item.note.concertMidi &&
          (item.note.tieFromPrevBar || (prev.note.slurStart && item.note.slurEnd)) &&
          prev.endBeat > startAtBeat + 0.001;

        const effectiveStartBeat = Math.max(item.startBeat, startAtBeat);
        const noteWhen = musicStartSec + (effectiveStartBeat - startAtBeat) * secPerQuarter;

        if (!item.note.isRest && options.playAudioNotes && !isTiedFromPrev) {
          let totalEndBeat = item.endBeat;
          let j = i + 1;
          while (j < flatExNotes.length) {
            const nextItem = flatExNotes[j];
            const prevItem = flatExNotes[j - 1];
            const continues =
              !nextItem.note.isRest &&
              nextItem.note.concertMidi === item.note.concertMidi &&
              (nextItem.note.tieFromPrevBar || (prevItem.note.slurStart && nextItem.note.slurEnd));
            if (!continues) break;
            totalEndBeat = nextItem.endBeat;
            j++;
          }
          const durSec = (totalEndBeat - effectiveStartBeat) * secPerQuarter;
          this.playWindNote(
            noteWhen,
            durSec,
            item.note.concertMidi,
            ex.instrument.id,
            item.note.articulation
          );
        }

        timeline.push({
          startBeat: item.startBeat,
          endBeat: item.endBeat,
          key: `${exIdx}-${item.mIdx}-${item.nIdx}`,
          fire: () => callbacks.onNoteActive?.(exIdx, item.mIdx, item.nIdx),
        });
      }
    });

    this.startProgressLoop(
      ctx,
      musicStartSec,
      startAtBeat,
      totalBeats,
      secPerQuarter,
      timeline,
      callbacks.onProgress,
      callbacks.onFinish
    );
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
