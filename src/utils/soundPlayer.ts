// Sound generation using Web Audio API
// Creates synthetic sounds that mimic phone alerts

type SoundType = 'phone' | 'alarm' | 'siren' | 'notification';

const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;

function createOscillator(frequency: number, type: OscillatorType = 'sine'): OscillatorNode | null {
  if (!audioContext) return null;

  const oscillator = audioContext.createOscillator();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  return oscillator;
}

function createGainNode(initialGain: number = 0.3): GainNode | null {
  if (!audioContext) return null;

  const gainNode = audioContext.createGain();
  gainNode.gain.setValueAtTime(initialGain, audioContext.currentTime);
  return gainNode;
}

function playPhoneRingtone(): Promise<void> {
  return new Promise((resolve) => {
    if (!audioContext) return resolve();

    const frequencies = [800, 1000];
    const duration = 0.4;
    const gap = 0.1;
    const rings = 3;

    let currentTime = audioContext.currentTime;

    for (let i = 0; i < rings; i++) {
      frequencies.forEach((freq) => {
        const osc = createOscillator(freq, 'sine');
        const gain = createGainNode(0.2);

        if (!osc || !gain) return;

        osc.connect(gain);
        gain.connect(audioContext.destination);

        // Fade in
        gain.gain.setValueAtTime(0, currentTime);
        gain.gain.linearRampToValueAtTime(0.2, currentTime + 0.05);

        // Fade out
        gain.gain.setValueAtTime(0.2, currentTime + duration - 0.05);
        gain.gain.linearRampToValueAtTime(0, currentTime + duration);

        osc.start(currentTime);
        osc.stop(currentTime + duration);

        currentTime += duration + gap;
      });
    }

    setTimeout(resolve, (duration + gap) * frequencies.length * rings * 1000);
  });
}

function playAlarm(): Promise<void> {
  return new Promise((resolve) => {
    if (!audioContext) return resolve();

    const duration = 0.15;
    const beeps = 6;
    let currentTime = audioContext.currentTime;

    for (let i = 0; i < beeps; i++) {
      const freq = i % 2 === 0 ? 1200 : 1000;
      const osc = createOscillator(freq, 'square');
      const gain = createGainNode(0.15);

      if (!osc || !gain) continue;

      osc.connect(gain);
      gain.connect(audioContext.destination);

      osc.start(currentTime);
      osc.stop(currentTime + duration);

      currentTime += duration + 0.05;
    }

    setTimeout(resolve, (duration + 0.05) * beeps * 1000);
  });
}

function playSiren(): Promise<void> {
  return new Promise((resolve) => {
    if (!audioContext) return resolve();

    const duration = 1.5;
    const osc = createOscillator(800, 'sawtooth');
    const gain = createGainNode(0.2);

    if (!osc || !gain) return resolve();

    osc.connect(gain);
    gain.connect(audioContext.destination);

    const currentTime = audioContext.currentTime;

    // Create a sweeping siren effect
    osc.frequency.setValueAtTime(600, currentTime);
    osc.frequency.linearRampToValueAtTime(1200, currentTime + duration / 2);
    osc.frequency.linearRampToValueAtTime(600, currentTime + duration);

    osc.start(currentTime);
    osc.stop(currentTime + duration);

    setTimeout(resolve, duration * 1000);
  });
}

function playNotification(): Promise<void> {
  return new Promise((resolve) => {
    if (!audioContext) return resolve();

    const notes = [
      { freq: 800, duration: 0.1 },
      { freq: 1000, duration: 0.15 }
    ];

    let currentTime = audioContext.currentTime;

    notes.forEach((note) => {
      const osc = createOscillator(note.freq, 'sine');
      const gain = createGainNode(0.25);

      if (!osc || !gain) return;

      osc.connect(gain);
      gain.connect(audioContext.destination);

      // Quick fade in and out for a clean "ding" sound
      gain.gain.setValueAtTime(0, currentTime);
      gain.gain.linearRampToValueAtTime(0.25, currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.01, currentTime + note.duration);

      osc.start(currentTime);
      osc.stop(currentTime + note.duration);

      currentTime += note.duration + 0.05;
    });

    setTimeout(resolve, notes.reduce((sum, note) => sum + note.duration + 0.05, 0) * 1000);
  });
}

export async function playSound(type: SoundType): Promise<void> {
  try {
    // Resume audio context if it's suspended (due to browser autoplay policies)
    if (audioContext && audioContext.state === 'suspended') {
      await audioContext.resume();
    }

    switch (type) {
      case 'phone':
        await playPhoneRingtone();
        break;
      case 'alarm':
        await playAlarm();
        break;
      case 'siren':
        await playSiren();
        break;
      case 'notification':
        await playNotification();
        break;
    }
  } catch (error) {
    console.error('Error playing sound:', error);
  }
}
