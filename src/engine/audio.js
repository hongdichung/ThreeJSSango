/**
 * Classical Chinese Three Kingdoms Procedural Audio Engine (古箏／竹笛／戰鼓 Web Audio 合成)
 * Replaces harsh raw 8-bit tones with plucked Guzheng strings, breathy Dizi harmonics, and resonant War Drums.
 */

const PENTATONIC = {
  C3: 130.81, D3: 146.83, E3: 164.81, G3: 196.0, A3: 220.0,
  C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.0, A4: 440.0,
  C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0,
};

const TRACKS = {
  overworld: {
    tempo: 205,
    lead: 'guzheng',
    drumEvery: 8,
    melody: [
      'D4', 'E4', 'G4', 'A4', 'C5', 'A4', 'G4', 'E4',
      'D4', 'E4', 'G4', 'E4', 'D4', null, 'A3', null,
      'E4', 'G4', 'A4', 'C5', 'D5', 'C5', 'A4', 'G4',
      'A4', 'G4', 'E4', 'D4', 'E4', null, null, null,
    ],
    bass: ['D3', null, 'A3', null, 'G3', null, 'D3', null, 'E3', null, 'A3', null, 'D3', null, 'A3', null],
  },
  battle: {
    tempo: 138,
    lead: 'guzheng_fierce',
    drumEvery: 2,
    melody: [
      'A4', 'A4', 'C5', 'D5', 'E5', 'D5', 'C5', 'A4',
      'G4', 'A4', 'C5', 'A4', 'G4', 'E4', 'G4', 'A4',
      'E5', 'E5', 'G5', 'E5', 'D5', 'C5', 'D5', 'E5',
      'C5', 'A4', 'G4', 'E4', 'A4', null, 'E4', null,
    ],
    bass: ['A3', 'E3', 'A3', 'E3', 'G3', 'D3', 'G3', 'D3', 'C3', 'G3', 'C3', 'G3', 'E3', 'E3', 'A3', 'E3'],
  },
  boss: {
    tempo: 118,
    lead: 'guzheng_fierce',
    drumEvery: 2,
    melody: [
      'D5', 'C5', 'A4', 'G4', 'A4', 'C5', 'D5', 'E5',
      'G5', 'E5', 'D5', 'C5', 'D5', null, 'A4', null,
      'A4', 'C5', 'D5', 'E5', 'D5', 'C5', 'A4', 'G4',
      'E4', 'G4', 'A4', 'C5', 'D5', null, 'D5', null,
    ],
    bass: ['D3', 'D3', 'A3', 'D3', 'G3', 'G3', 'D3', 'G3', 'A3', 'A3', 'E3', 'A3', 'D3', 'A3', 'D3', 'D3'],
  },
  victory: {
    tempo: 155,
    lead: 'dizi',
    drumEvery: 4,
    melody: ['C5', 'D5', 'E5', 'G5', 'E5', 'G5', 'A5', null, 'G5', 'E5', 'D5', 'C5', 'D5', 'E5', 'C5', null],
    bass: ['C3', 'G3', 'C3', 'G3', 'A3', 'E3', 'G3', 'C3'],
  },
};

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.currentTrack = null;
    this.timerId = null;
    this.step = 0;
  }

  _ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopBGM();
    } else if (this.currentTrack) {
      const t = this.currentTrack;
      this.currentTrack = null;
      this.playBGM(t);
    }
    return this.muted;
  }

  playBGM(trackName) {
    if (this.currentTrack === trackName && this.timerId) return;
    this.stopBGM();
    this.currentTrack = trackName;
    if (this.muted) return;
    const track = TRACKS[trackName];
    if (!track) return;

    this.step = 0;
    this.timerId = setInterval(() => {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      const mNote = track.melody[this.step % track.melody.length];
      const bNote = track.bass[this.step % track.bass.length];
      const dur = (track.tempo / 1000) * 1.35;

      if (mNote && PENTATONIC[mNote]) {
        if (track.lead === 'dizi') {
          this._playDizi(PENTATONIC[mNote], dur, 0.055);
        } else {
          this._playGuzheng(PENTATONIC[mNote], dur, track.lead === 'guzheng_fierce' ? 0.065 : 0.055);
        }
      }
      if (bNote && PENTATONIC[bNote]) {
        this._playGuzheng(PENTATONIC[bNote], dur * 1.1, 0.048);
      }
      if (track.drumEvery && this.step % track.drumEvery === 0) {
        this._playWarDrum(track.lead === 'guzheng_fierce' ? 0.09 : 0.045);
      }
      this.step++;
    }, track.tempo);
  }

  stopBGM() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  // Plucked Guzheng string (warm fundamental + octave overtone + lowpass pluck decay)
  _playGuzheng(freq, dur, vol = 0.06) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 5.2, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.4, now + dur);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

    const g2 = this.ctx.createGain();
    g2.gain.value = 0.25;

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + dur + 0.03);
    osc2.stop(now + dur + 0.03);
  }

  // Breathy Dizi Bamboo Flute with gentle vibrato
  _playDizi(freq, dur, vol = 0.055) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const vib = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    vib.frequency.value = 5.5;
    vibGain.gain.value = freq * 0.012;
    vib.connect(vibGain);
    vibGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    vib.start(now);
    osc.stop(now + dur + 0.03);
    vib.stop(now + dur + 0.03);
  }

  // Resonant Chinese Taiko / War Drum (戰鼓)
  _playWarDrum(vol = 0.08) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(128, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.18);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  _tone(freq, dur, type = 'triangle', vol = 0.08, slideTo = null) {
    this._ensureCtx();
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + dur);
    }
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  sfx(name) {
    this._ensureCtx();
    if (this.muted || !this.ctx) return;
    if (name === 'click') {
      this._playGuzheng(784, 0.09, 0.055);
    } else if (name === 'hit') {
      this._playWarDrum(0.14);
      this._tone(240, 0.11, 'sawtooth', 0.09, 65);
    } else if (name === 'crit') {
      this._playWarDrum(0.18);
      this._tone(620, 0.09, 'sawtooth', 0.11, 140);
      setTimeout(() => this._playGuzheng(880, 0.24, 0.095), 55);
    } else if (name === 'magic') {
      this._tone(360, 0.24, 'sine', 0.085, 980);
      setTimeout(() => this._playGuzheng(659, 0.28, 0.08), 85);
    } else if (name === 'heal') {
      [523.25, 659.25, 783.99].forEach((f, i) => {
        setTimeout(() => this._playGuzheng(f, 0.22, 0.075), i * 75);
      });
    } else if (name === 'levelup') {
      this._playWarDrum(0.14);
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        setTimeout(() => this._playGuzheng(f, 0.3, 0.085), i * 105);
      });
    } else if (name === 'encounter') {
      this._playWarDrum(0.16);
      [330, 440, 523, 659].forEach((f, i) => {
        setTimeout(() => this._playGuzheng(f, 0.14, 0.085), i * 60);
      });
    }
  }
}

export const audio = new AudioEngine();
