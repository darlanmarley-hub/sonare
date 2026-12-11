export interface PitchReading {
  frequency: number;
  midiFloat: number;
  midi: number;
  clarity: number;
}

/**
 * Real-time monophonic pitch detector using the YIN algorithm over Web Audio.
 * Tuned for wind instruments (approx. 65 Hz to 1600 Hz).
 */
export class PitchDetector {
  private ctx: AudioContext | null = null;
  private ownsCtx = false;
  private stream: MediaStream | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private analyser: AnalyserNode | null = null;
  private buffer: Float32Array<ArrayBuffer> | null = null;
  private yinBuffer: Float32Array | null = null;
  private running = false;

  public async start(sharedCtx?: AudioContext): Promise<void> {
    if (this.running) return;

    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Microfone não suportado neste navegador.');
    }

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    });

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = sharedCtx ?? new AudioCtx();
    this.ownsCtx = !sharedCtx;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 4096;
    analyser.smoothingTimeConstant = 0;
    source.connect(analyser);

    this.ctx = ctx;
    this.stream = stream;
    this.source = source;
    this.analyser = analyser;
    this.buffer = new Float32Array(new ArrayBuffer(analyser.fftSize * 4));
    this.yinBuffer = new Float32Array(analyser.fftSize / 2);
    this.running = true;
  }

  public stop(): void {
    this.running = false;
    if (this.source) {
      try {
        this.source.disconnect();
      } catch {
        // ignore
      }
      this.source = null;
    }
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
      this.stream = null;
    }
    if (this.ctx) {
      if (this.ownsCtx) {
        void this.ctx.close();
      }
      this.ctx = null;
      this.ownsCtx = false;
    }
    this.analyser = null;
    this.buffer = null;
    this.yinBuffer = null;
  }

  public isRunning(): boolean {
    return this.running;
  }

  /**
   * Captures current microphone frame and returns detected pitch, or null on silence/unclear tone.
   */
  public detect(): PitchReading | null {
    if (!this.running || !this.analyser || !this.buffer || !this.yinBuffer || !this.ctx) {
      return null;
    }

    this.analyser.getFloatTimeDomainData(this.buffer);
    const buf = this.buffer;
    const len = buf.length;

    // Silence gate via RMS
    let sumSq = 0;
    for (let i = 0; i < len; i++) {
      sumSq += buf[i] * buf[i];
    }
    const rms = Math.sqrt(sumSq / len);
    if (rms < 0.015) return null;

    const sampleRate = this.ctx.sampleRate;
    const halfLen = this.yinBuffer.length;
    const yin = this.yinBuffer;

    const minTau = Math.max(2, Math.floor(sampleRate / 1600));
    const maxTau = Math.min(halfLen - 1, Math.floor(sampleRate / 65));

    // 1. Difference function
    yin[0] = 1;
    let runningSum = 0;
    for (let tau = 1; tau <= maxTau; tau++) {
      let diff = 0;
      for (let i = 0; i < halfLen; i++) {
        const delta = buf[i] - buf[i + tau];
        diff += delta * delta;
      }
      runningSum += diff;
      yin[tau] = runningSum > 0 ? (diff * tau) / runningSum : 1;
    }

    // 2. Absolute threshold
    const threshold = 0.15;
    let tauEstimate = -1;
    for (let tau = minTau; tau < maxTau; tau++) {
      if (yin[tau] < threshold) {
        while (tau + 1 <= maxTau && yin[tau + 1] < yin[tau]) {
          tau++;
        }
        tauEstimate = tau;
        break;
      }
    }

    if (tauEstimate === -1) return null;

    // 3. Parabolic interpolation for sub-sample accuracy
    let betterTau = tauEstimate;
    if (tauEstimate > minTau && tauEstimate < maxTau) {
      const s0 = yin[tauEstimate - 1];
      const s1 = yin[tauEstimate];
      const s2 = yin[tauEstimate + 1];
      const denom = 2 * (2 * s1 - s2 - s0);
      if (Math.abs(denom) > 1e-6) {
        betterTau = tauEstimate + (s2 - s0) / denom;
      }
    }

    const frequency = sampleRate / betterTau;
    if (!Number.isFinite(frequency) || frequency < 65 || frequency > 1600) {
      return null;
    }

    const midiFloat = 69 + 12 * Math.log2(frequency / 440);
    return {
      frequency,
      midiFloat,
      midi: Math.round(midiFloat),
      clarity: 1 - yin[tauEstimate],
    };
  }
}

const PT_NOTE_NAMES = ['Dó', 'Dó#', 'Ré', 'Mib', 'Mi', 'Fá', 'Fá#', 'Sol', 'Láb', 'Lá', 'Sib', 'Si'];

export function midiToPtName(midi: number): string {
  const pc = ((midi % 12) + 12) % 12;
  return PT_NOTE_NAMES[pc] ?? '';
}
