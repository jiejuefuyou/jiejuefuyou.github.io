(() => {
  "use strict";

  // Morning Crossing — 6/8, dotted quarter = 64. Each bar is a bass
  // note and three guitar strings, followed by the melody on the same grid.
  const eighth = 60 / (64 * 3);
  const D = [38, 57, 61, 66], Fsm = [42, 52, 57, 61];
  const Bm = [47, 54, 57, 62], A = [45, 55, 61, 64];
  const G = [43, 54, 59, 62], Em = [40, 55, 59, 62];
  const Dfs = [42, 57, 62, 64], Gm = [43, 52, 58, 62];
  const theme = [
    [D,   66, 0, 69, 74, 0, 76],
    [Fsm, 73, 0,  0,  0, 69],
    [Bm,   0, 0, 66, 69, 0, 71],
    [Dfs, 64],
    [G,   62, 0, 66, 69, 0, 71],
    [Dfs, 69, 0,  0, 66, 64],
  ];
  const score = [
    ...theme,
    [Em,  67, 0,  0,  0, 64, 62],
    [A,   61, 0,  0,  0,  0, 64],
    ...theme,
    [Em,  62, 0,  0, 59,  0, 64],
    [D,   62],

    [G,    0, 0, 69, 71, 74],
    [A,   76, 0,  0, 73,  0, 69],
    [Fsm, 66, 0,  0,  0, 69],
    [Bm,  71, 0,  0,  0,  0, 73],
    [G,   74, 0,  0, 78, 76, 74],
    [Dfs, 69, 0,  0,  0, 66],
    [Em,   0, 0, 64, 67, 71],
    [A,   69, 0,  0,  0,  0, 64],

    [D,   66, 0, 69, 74,  0, 76],
    [Fsm, 73, 0,  0, 69,  0, 66],
    [Bm,   0, 0, 69, 71,  0, 73],
    [Dfs, 74],
    [G,   71, 0,  0, 69,  0, 67],
    [Gm,  70, 0,  0,  0, 67, 64],
    [D,   62],
    [A,    0, 0,  0,  0, 57, 64],
  ];

  function arrange(context, output) {
    const echo = context.createDelay();
    const wet = context.createGain();
    echo.delayTime.value = eighth * 1.5;
    wet.gain.value = 0.15;
    echo.connect(wet).connect(output);

    function instrument(pan, attack, harmonics) {
      const wave = context.createPeriodicWave(new Float32Array(harmonics.length), harmonics);
      const channel = context.createStereoPanner();
      channel.pan.value = pan;
      channel.connect(output);
      if (pan) channel.connect(echo);

      return (start, pitch, level, duration) => {
        const source = context.createOscillator();
        source.setPeriodicWave(wave);
        source.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
        const envelope = context.createGain();
        const end = start + duration * eighth;
        envelope.gain.setValueAtTime(0, start);
        envelope.gain.linearRampToValueAtTime(level, start + attack);
        envelope.gain.exponentialRampToValueAtTime(level * 0.32, start + duration * eighth * 0.4);
        envelope.gain.exponentialRampToValueAtTime(0.0001, end);
        source.connect(envelope).connect(channel);
        source.start(start);
        source.stop(end);
      };
    }

    const bass = instrument(0, 0.038, [0, 1, 0.42, 0.16, 0.04]);
    const nylon = instrument(-0.25, 0.012, [0, 1, 0.46, 0.22, 0.11, 0.04, 0.02]);
    const mallet = instrument(0.14, 0.009, [0, 1, 0.12, 0.025, 0.16, 0, 0.012]);

    return (bar, time) => {
      const [[root, low, mid, high], ...melody] = score[bar];
      bass(time, root, 0.119, 6);
      nylon(time + eighth, low, 0.058, 4);
      nylon(time + eighth * 2, mid, 0.046, 4);
      nylon(time + eighth * 3, high, 0.063, 5);
      if (bar % 4 !== 3) nylon(time + eighth * 4.5, mid, 0.038, 3);
      melody.forEach((pitch, i) => {
        if (!pitch) return;
        const accent = i % 3 === 0;
        mallet(time + eighth * i, pitch, accent ? 0.091 : 0.072, accent ? 5 : 3.5);
      });
    };
  }

  let session = null;
  const notify = detail => window.dispatchEvent(new CustomEvent("musicchange", { detail }));

  function stop() {
    if (!session) return;
    const { context, output, timer } = session;
    session = null;
    clearInterval(timer);
    context.onstatechange = null;
    if (context.state === "running" && !document.hidden && output) {
      output.gain.setTargetAtTime(0, context.currentTime, 0.009);
      setTimeout(() => context.close(), 60);
    } else if (context.state !== "closed") {
      context.close();
    }
    if (timer) notify(false);
  }

  async function toggle() {
    if (session) {
      stop();
      return false;
    }
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio || document.hidden) return false;
    let context;
    try {
      context = new Audio();
      session = { context };
      await context.resume();
      if (session?.context !== context) return false;
      context.onstatechange = () => {
        if (context.state !== "running") stop();
      };
      const output = context.createGain();
      session.output = output;
      output.connect(context.destination);
      const playBar = arrange(context, output);
      let bar = 0;
      let next = context.currentTime + 0.04;
      function schedule() {
        if (next > context.currentTime + 0.35) return;
        next = Math.max(next, context.currentTime);
        playBar(bar, next);
        bar = (bar + 1) % score.length;
        next += 6 * eighth;
      }
      schedule();
      session.timer = setInterval(schedule, 120);
      notify(true);
      return true;
    } catch {
      if (session?.context === context) stop();
      return false;
    }
  }

  window.studioMusic = { toggle, stop };
  window.addEventListener("pagehide", stop);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
})();
