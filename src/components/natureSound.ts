import { smooth } from './landscape';

export function natureSound() {
  const audio = new AudioContext();
  const master = audio.createGain();
  master.gain.value = 0;
  master.connect(audio.destination);
  const noise = audio.createBuffer(2, audio.sampleRate * 6, audio.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const samples = noise.getChannelData(channel);
    for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1;
  }

  function modulate(parameter: AudioParam, rate: number, depth: number) {
    const cycle = audio.createOscillator();
    const range = audio.createGain();
    cycle.frequency.value = rate;
    range.gain.value = depth;
    cycle.connect(range).connect(parameter);
    cycle.start();
  }

  function layer(frequency: number, depth: number, rate: number, resonance: number) {
    const source = audio.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = frequency;
    filter.Q.value = resonance;
    modulate(filter.frequency, rate, depth);
    const level = audio.createGain();
    level.gain.value = 0;
    source.connect(filter).connect(level).connect(master);
    source.start(0, Math.random() * noise.duration);
    return level.gain;
  }

  const brook = layer(2100, 610, .41, .85);
  const canopy = layer(920, 590, .18, .74);
  const gusts = layer(270, 178, .133, 1.6);
  const whistle = layer(630, 115, .1, 21);
  const breeze = layer(390, 110, .087, 1.1);
  const rollers = audio.createOscillator();
  rollers.type = 'triangle';
  rollers.frequency.value = 103;
  modulate(rollers.frequency, 2.4, 2.8);
  const motor = audio.createGain();
  motor.gain.value = 0;
  rollers.connect(motor).connect(master);
  rollers.start();

  function envelope(start: number, length: number, peak: number, pan: number, attack: number) {
    const level = audio.createGain();
    level.gain.setValueAtTime(0, start);
    level.gain.linearRampToValueAtTime(peak, start + attack);
    level.gain.exponentialRampToValueAtTime(.00001, start + length);
    const stereo = audio.createStereoPanner();
    stereo.pan.value = pan;
    level.connect(stereo).connect(master);
    return level;
  }

  function note(start: number, length: number, from: number, to: number, peak: number, pan: number, attack = length * .13) {
    const voice = audio.createOscillator();
    voice.frequency.setValueAtTime(from, start);
    voice.frequency.exponentialRampToValueAtTime(to, start + length);
    voice.connect(envelope(start, length, peak, pan, attack));
    voice.start(start);
    voice.stop(start + length);
  }

  function rustle(start: number, pitch: number, length: number, peak: number, pan: number) {
    const source = audio.createBufferSource();
    source.buffer = noise;
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = pitch;
    source.connect(filter).connect(envelope(start, length, peak, pan, .012));
    source.start(start, Math.random() * 4, length);
  }

  function bell(start: number, pitch: number, peak: number, pan: number) {
    for (const [ratio, decay, volume] of [[1, 3.6, 1], [2.01, 2.1, .42], [2.74, 1.2, .21], [4.09, .7, .1]]) {
      note(start, decay, pitch * ratio, pitch * ratio, peak * volume, pan, .008);
    }
  }

  const cues: [number, (start: number) => void][] = [];
  for (const [index, position] of [.021, .035, .046, .057, .071, .089].entries()) {
    cues.push([position, start => {
      const pan = .7 - index * .115;
      note(start, .22, index % 2 ? 162 : 184, 78, .115, pan, .006);
      rustle(start, 680, .13, .27, pan);
    }]);
  }
  cues.push([.12, start => {
    rustle(start, 480, .29, .32, .25);
    note(start, .22, 116, 61, .15, .25);
    bell(start + .18, 659, .075, -.26);
    bell(start + .55, 494, .062, -.26);
  }]);
  for (const position of [.211, .415, .615, .8]) {
    cues.push([position, start => {
      for (const delay of [0, .13]) {
        rustle(start + delay, 420, .24, .24, .23);
        note(start + delay, .21, 99, 65, .084, .23);
      }
    }]);
  }
  cues.push([.837, start => bell(start, 392, .062, .35)]);
  for (const position of [.881, .904, .919, .931, .943, .955, .969]) {
    cues.push([position, start => {
      rustle(start, 1280, .24, .19, .41);
      rustle(start + .055, 3650, .22, .073, .41);
    }]);
  }
  cues.push([.983, start => {
    bell(start, 294, .09, -.24);
    bell(start + .37, 440, .054, .25);
    bell(start + .81, 587, .041, .04);
  }]);

  let progress = 0;
  let muted = true;
  let moving = false;
  function altitude(value: number, playing = false) {
    const now = audio.currentTime;
    if (!muted && playing && value > progress && value - progress < .01) {
      for (const [position, play] of cues) {
        if (progress < position && position <= value) play(now + .015);
      }
    }
    moving = playing;
    progress = value;
  }

  let nextCall = 0;
  let nextWater = 0;
  let nextInsect = 0;
  let lastZone = -1;
  function mix() {
    if (muted || audio.state !== 'running') return;
    const now = audio.currentTime;
    const forest = smooth(.11, .21, progress);
    const ridge = smooth(.35, .47, progress);
    const dusk = smooth(.58, .7, progress);
    const summit = smooth(.81, .91, progress);
    const valley = 1 - forest;
    const wind = ridge - dusk;
    const swell = .62 + .25 * Math.sin(now * 1.34) + .13 * Math.sin(now * 2.7);
    brook.setTargetAtTime(.145 * valley, now, .16);
    canopy.setTargetAtTime(.21 * (forest - ridge) * swell, now, .21);
    gusts.setTargetAtTime(.97 * wind * swell, now, .19);
    whistle.setTargetAtTime(.35 * wind * swell ** 2, now, .24);
    breeze.setTargetAtTime(.18 * (dusk - summit) + .44 * summit * swell, now, .25);
    motor.gain.setTargetAtTime(moving ? .042 * (forest - ridge + .4 * (dusk - summit)) : 0, now, .14);
    const zone = progress < .16 ? 0 : progress < .42 ? 1 : progress < .64 ? 2 : progress < .865 ? 3 : 4;
    if (lastZone !== zone) {
      nextCall = now + .22;
      lastZone = zone;
    }
    const pan = Math.random() * 1.5 - .75;
    const start = now + .025;
    if (valley && now >= nextWater) {
      const tone = 450 + Math.random() * 1000;
      note(start, .09, tone, tone * 1.48, .028 * valley, pan);
      nextWater = now + .06 + Math.random() * .14;
    }
    if (dusk > summit && now >= nextInsect) {
      const tone = 3350 + Math.random() * 690;
      for (let pulse = 0; pulse < 5; pulse++) {
        note(start + pulse * .047, .044, tone, tone * 1.025, .023 * (dusk - summit), pan);
      }
      nextInsect = now + .36 + Math.random() * .56;
    }
    if (now < nextCall) return;
    nextCall = now + 2.1 + Math.random() * 1.7;
    if (zone === 0) {
      note(start, .32, 1870, 2590, .053, -.65);
      note(start + .23, .24, 2520, 1420, .042, -.65);
    } else if (zone === 1) {
      const pitch = 1370 + Math.random() * 460;
      for (const [delay, side, volume] of [[0, pan, .066], [.78, -pan, .034]]) {
        note(start + delay, .24, pitch, pitch * 1.6, volume, side);
        note(start + delay + .16, .31, pitch * 1.48, pitch * .94, volume, side);
        note(start + delay + .45, .19, pitch, pitch * 1.28, volume * .7, side);
      }
    } else if (zone === 2) {
      const pitch = Math.random() > .5 ? 880 : 659;
      bell(start, pitch, .036, pan);
      bell(start + .47, pitch * .75, .025, -pan);
    } else if (zone === 3) {
      note(start, .55, 430, 351, .062, pan);
      note(start + .61, 1.02, 377, 305, .068, pan, .2);
      nextCall = now + 5.4;
    } else {
      rustle(start, 780, .29, .09, .65);
      rustle(start + .13, 1110, .2, .073, .65);
    }
  }

  const timer = window.setInterval(mix, 60);
  function mute(value: boolean) {
    muted = value;
    if (!value) void audio.resume();
    master.gain.setTargetAtTime(value ? 0 : .65, audio.currentTime, value ? .025 : .12);
  }
  function visibility() {
    if (document.hidden) void audio.suspend();
    else if (!muted) void audio.resume();
  }
  document.addEventListener('visibilitychange', visibility);
  return { altitude, mute, dispose() {
    clearInterval(timer);
    document.removeEventListener('visibilitychange', visibility);
    void audio.close();
  }};
}
