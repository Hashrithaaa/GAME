function listen() {
  if (source) {
    stop();
    $("#play").textContent = "▶ Listen";
    return;
  }
  let A = (audioCtx ??= new AudioContext());
  A.resume();
  let sr = A.sampleRate,
    B = A.createBuffer(1, sr * 12, sr),
    d = B.getChannelData(0),
    q = 0;
  for (let j = 0; j < d.length; j++) {
    let t = j / sr;
    q = 0.95 * q + 0.05 * (Math.random() * 2 - 1);
    d[j] =
      state.freq === 884 ? q * 0.34 : q * 0.65 + (Math.random() - 0.5) * 0.05;
    if (state.freq === 884)
      for (let [start, len, hz] of [
        [1, 2, 154],
        [3.7, 0.7, 154],
        [6, 1.8, 204],
        [6.4, 1, 249],
        [7.7, 2.6, 122],
        [8.9, 2, 184],
      ]) {
        let u = t - start;
        if (u > 0 && u < len) {
          let p = 6.283185 * hz * u;
          d[j] +=
            0.105 *
            Math.min(1, u * 8, (len - u) * 3) *
            (Math.sin(p) + 0.4 * Math.sin(2 * p) + 0.2 * Math.sin(3 * p));
        }
      }
  }
  source = A.createBufferSource();
  source.buffer = B;
  source.loop = true;
  source.connect(A.destination);
  source.start();
  $("#play").textContent = "■ Stop";
}
function tune(n) {
  stop();
  state.freq = Math.max(875, Math.min(1080, +n));
  save();
  $("#slider").value = state.freq;
  $("#mhz").textContent = (state.freq / 10).toFixed(1) + " MHz";
  $("#play").textContent = "▶ Listen";
  $("#log").textContent =
    state.freq === 884
      ? transcript
      : "Static   ~   No recording on this frequency.";
}
function radio() {
  openWin(
    "radio",
    7,
    "Radio — FM Archive",
    '<div class=dial><div id=mhz></div><input aria-label="FM frequency" id=slider type=range min=875 max=1080 oninput="tune(this.value)"></div><div class=bar><button onclick="tune(state.freq-1)">− 0.1</button><button onclick="tune(state.freq+1)">+ 0.1</button><button class=push id=play onclick="listen()">▶ Listen</button></div><div class=reader id=log></div>',
    465,
  );
  tune(state.freq);
  place(win.radio, win.radio.offsetLeft, win.radio.offsetTop);
}

// Two short, damped impacts simulate a mechanical mouse switch.
(function installClickSounds() {
  const key = "lowTideClicks";
  let enabled = true;
  try { enabled = localStorage.getItem(key) !== "off"; } catch {}
  const toggle = document.createElement("button");
  toggle.id = "clickSounds";
  toggle.style.cssText = "padding:4px 7px;flex:none";
  document.querySelector("#tray").before(toggle);

  function display() {
    toggle.title = enabled ? "Mute click sounds" : "Enable click sounds";
    toggle.setAttribute("aria-label", "Click sounds");
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="#393262" d="M1 6h4l5-4v14l-5-4H1z"/>' +
      (enabled ? '<path d="M12 6q3 3 0 6M14 3q6 6 0 12" stroke="#584098" fill="none" stroke-width="1.6"/>' :
      '<path d="M12 6l5 6m0-6-5 6" stroke="#ad3149" stroke-width="2"/>') + '</svg>';
  }
  display();

  function tick() {
    if (!enabled || !window.AudioContext) return;
    try {
      const ctx = audioCtx ??= new AudioContext();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      const rate = ctx.sampleRate;
      const sample = ctx.createBuffer(1, Math.ceil(rate * 0.046), rate);
      const data = sample.getChannelData(0);
      for (const [delay, hz, level] of [[0, 1660, 0.12], [0.013, 930, 0.075]]) {
        const start = Math.floor(rate * delay);
        for (let i = start; i < data.length; i++) {
          const t = (i - start) / rate;
          const impact = (Math.random() * 2 - 1) * Math.exp(-950 * t);
          const body = Math.sin(2 * Math.PI * hz * t) * Math.exp(-240 * t);
          data[i] += level * (impact + 0.67 * body);
        }
      }
      const sound = ctx.createBufferSource();
      sound.buffer = sample;
      sound.playbackRate.value = 0.96 + Math.random() * 0.08;
      sound.connect(ctx.destination);
      sound.start();
    } catch { /* The desktop also works without audio. */ }
  }
  toggle.onclick = () => {
    enabled = !enabled;
    try { localStorage.setItem(key, enabled ? "on" : "off"); } catch {}
    display();
    tick();
  };
  function bind(doc) {
    if (!doc) return;
    doc.addEventListener("pointerdown", press, true);
    doc.addEventListener("click", keyboard, true);
  }
  function press(e) {
    if (e.button === 0 && !toggle.contains(e.target)) tick();
  }
  function keyboard(e) {
    if (e.detail === 0 && e.isTrusted && !toggle.contains(e.target)) tick();
  }
  bind(document);
  function connectBooklet() {
    const frame = document.querySelector("#records iframe");
    bind(frame.contentDocument);
    frame.addEventListener("load", () => bind(frame.contentDocument));
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", connectBooklet, {once:true});
  } else connectBooklet();
})();
