/**
 * Serene Royal Indian Ambient Sound Generator (Web Audio API)
 * Plays a warm, meditative acoustic Tanpura & Raag Yaman drone
 * with gentle soft sitar harmonics for a royal Indian invitation feel.
 */

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let isPlayingInternal = false;
let droneOscillators: OscillatorNode[] = [];
let chimeTimer: number | null = null;

export const startRoyalAmbientSound = () => {
  if (isPlayingInternal) return;

  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    // Smooth fade in over 2.5 seconds
    masterGain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 2.5);
    masterGain.connect(audioCtx.destination);

    // Root fundamental (C# / D# tanpura drone: 138.59 Hz, 207.65 Hz (Pa), 277.18 Hz (Sa))
    const baseFreqs = [138.59, 207.65, 277.18, 554.37];
    droneOscillators = [];

    baseFreqs.forEach((freq, idx) => {
      if (!audioCtx || !masterGain) return;
      const osc = audioCtx.createOscillator();
      const oscGain = audioCtx.createGain();
      
      // Warm sine + subtle triangle warmth
      osc.type = idx === 0 ? 'sine' : idx === 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      // Subtle warm detune for shimmer
      osc.detune.setValueAtTime((idx - 1.5) * 3.5, audioCtx.currentTime);

      const gainLevel = idx === 0 ? 0.08 : idx === 1 ? 0.04 : idx === 2 ? 0.03 : 0.015;
      oscGain.gain.setValueAtTime(gainLevel, audioCtx.currentTime);

      // Connect
      osc.connect(oscGain);
      oscGain.connect(masterGain);

      osc.start();
      droneOscillators.push(osc);
    });

    // Gentle occasional soft acoustic bell / chime (Raag Yaman notes: Sa, Ga, Pa, Ni, Sa')
    const yamanNotes = [277.18, 349.23, 415.3, 523.25, 554.37, 698.46];
    const playSoftChime = () => {
      if (!audioCtx || !masterGain || !isPlayingInternal) return;
      
      const randomNote = yamanNotes[Math.floor(Math.random() * yamanNotes.length)];
      const chimeOsc = audioCtx.createOscillator();
      const chimeGain = audioCtx.createGain();
      
      chimeOsc.type = 'sine';
      chimeOsc.frequency.setValueAtTime(randomNote, audioCtx.currentTime);

      chimeGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      chimeGain.gain.exponentialRampToValueAtTime(0.03, audioCtx.currentTime + 0.1);
      chimeGain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 3.0);

      chimeOsc.connect(chimeGain);
      chimeGain.connect(masterGain);

      chimeOsc.start();
      chimeOsc.stop(audioCtx.currentTime + 3.2);

      const nextDelay = 3500 + Math.random() * 4000;
      chimeTimer = window.setTimeout(playSoftChime, nextDelay);
    };

    chimeTimer = window.setTimeout(playSoftChime, 1500);
    isPlayingInternal = true;
  } catch {
    // Audio context not allowed or restricted
  }
};

export const stopRoyalAmbientSound = () => {
  if (!isPlayingInternal || !audioCtx || !masterGain) return;

  try {
    if (chimeTimer) {
      clearTimeout(chimeTimer);
      chimeTimer = null;
    }

    // Smooth fade out
    masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);

    setTimeout(() => {
      droneOscillators.forEach(osc => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      });
      droneOscillators = [];
      isPlayingInternal = false;
    }, 1300);
  } catch {
    isPlayingInternal = false;
  }
};
