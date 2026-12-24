/**
 * Procedural Web Audio Chiptune / Pentatonic Three Kingdoms Audio Engine
 * Zero external asset dependencies; authentic 吞食天地-inspired retro RPG melodies & SFX.
 */

const PENTATONIC = {
  C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.0, A4: 440.0,
  C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0,
  C3: 130.81, D3: 146.83, E3: 164.81, G3: 196.0, A3: 220.0,
};

const TRACKS = {
  overworld: {
    tempo: 185,
    wave: 'triangle',
    melody: [
      'D4', 'E4', 'G4', 'A4', 'C5', 'A4', 'G4', 'E4',
      'D4', 'E4', 'G4', 'E4', 'D4', null, 'A3', null,
      'E4', 'G4', 'A4', 'C5', 'D5', 'C5', 'A4', 'G4',
      'A4', 'G4', 'E4', 'D4', 'E4', null, null, null,
    ],
    bass: ['D3', null, 'A3', null, 'G3', null, 'D3', null, 'E3', null, 'A3', null, 'D3', null, 'A3', null],
  },
  battle: {
    tempo: 132,
    wave: 'square',
    melody: [
      'A4', 'A4', 'C5', 'D5', 'E5', 'D5', 'C5', 'A4',
      'G4', 'A4', 'C5', 'A4', 'G4', 'E4', 'G4', 'A4',
      'E5', 'E5', 'G5', 'E5', 'D5', 'C5', 'D5', 'E5',
      'C5', 'A4', 'G4', 'E4', 'A4', null, 'E4', null,
    ],
    bass: ['A3', 'E3', 'A3', 'E3', 'G3', 'D3', 'G3', 'D3', 'C3', 'G3', 'C3', 'G3', 'E3', 'E3', 'A3', 'E3'],
  },
  boss: {
    tempo: 112,
    wave: 'sawtooth',
    melody: [
      'D5', 'C5', 'A4', 'G4', 'A4', 'C5', 'D5', 'E5',
      'G5', 'E5', 'D5', 'C5', 'D5', null, 'A4', null,
      'A4', 'C5', 'D5', 'E5', 'D5', 'C5', 'A4', 'G4',
      'E4', 'G4', 'A4', 'C5', 'D5', null, 'D5', null,
    ],
    bass: ['D3', 'D3', 'A3', 'D3', 'G3', 'G3', 'D3', 'G3', 'A3', 'A3', 'E3', 'A3', 'D3', 'A3', 'D3', 'D3'],
  },
  victory: {
    tempo: 145,
    wave: 'triangle',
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
      if (mNote && PENTATONIC[mNote]) {
        this._tone(PENTATONIC[mNote], track.tempo / 1000 * 0.85, track.wave, 0.045);
      }
      if (bNote && PENTATONIC[bNote]) {
        this._tone(PENTATONIC[bNote], track.tempo / 1000 * 0.9, 'triangle', 0.04);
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

  _tone(freq, dur, type = 'square', vol = 0.08, slideTo = null) {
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
      this._tone(660, 0.06, 'square', 0.05, 880);
    } else if (name === 'hit') {
      this._tone(190, 0.12, 'sawtooth', 0.11, 55);
    } else if (name === 'crit') {
      this._tone(520, 0.08, 'sawtooth', 0.12, 120);
      setTimeout(() => this._tone(780, 0.14, 'square', 0.1, 140), 60);
    } else if (name === 'magic') {
      this._tone(340, 0.24, 'sine', 0.09, 980);
      setTimeout(() => this._tone(620, 0.22, 'triangle', 0.08, 220), 90);
    } else if (name === 'heal') {
      this._tone(523, 0.1, 'triangle', 0.08);
      setTimeout(() => this._tone(659, 0.1, 'triangle', 0.08), 80);
      setTimeout(() => this._tone(784, 0.18, 'triangle', 0.09), 160);
    } else if (name === 'levelup') {
      [523, 659, 784, 1046].forEach((f, i) => {
        setTimeout(() => this._tone(f, 0.16, 'square', 0.075), i * 110);
      });
    } else if (name === 'encounter') {
      [330, 440, 392, 523, 494, 659].forEach((f, i) => {
        setTimeout(() => this._tone(f, 0.07, 'sawtooth', 0.08), i * 55);
      });
    }
  }
}

export const audio = new AudioEngine();
