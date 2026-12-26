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
