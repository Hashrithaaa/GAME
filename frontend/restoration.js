const lab = $("#studio"),
  scans = {
    0: {
      spots: [
        [21, 80],
        [189, 27],
        [132, 104],
      ],
      order: [2, 0, 1],
      target: [64, 72, 31],
    },
    1: {
      spots: [
        [37, 38],
        [134, 87],
        [200, 105],
        [65, 110],
      ],
      order: [1, 3, 0, 2],
      target: [79, 26, 69],
    },
    4: {
      spots: [
        [26, 54],
        [125, 74],
        [204, 88],
        [78, 118],
        [166, 25],
      ],
      order: [4, 2, 0, 1, 3],
      target: [87, 67, 78],
    },
  };
let scan, workprint, clean, chosen, photoId;
function repair() {
  photoId = state.index;
  scan = scans[photoId];
  if (!scan || state.fixed.includes(photoId)) return;
  workprint = state.studio[photoId] ??= { fit: [], knobs: [0, 50, 50] };
  chosen = null;
  let sourcePic = document.createElement("canvas");
  draw(sourcePic, photoId, true);
  clean = sourcePic.getContext("2d").getImageData(0, 0, 300, 184);
  lab.innerHTML =
    "<header>" +
    I[3] +
    "<span>Photo Lab — " +
    pics[photoId] +
    '</span><button aria-label="Close" onclick="lab.close()">×</button></header><div class=bench><div><div id=frame><canvas id=preview width=300 height=184></canvas></div><div id=strip></div></div><div id=controls><div id=quality></div>' +
    ["Noise reduction", "Exposure", "Color balance"]
      .map(
        (name, j) =>
          "<label>" +
          name +
          "<output id=out" +
          j +
          '></output><input type=range aria-label="' +
          name +
          '" min=0 max=100 value="' +
          workprint.knobs[j] +
          '" oninput="adjust(' +
          j +
          ',this.value)"><div class=meter><div id=m' +
          j +
          "></div></div></label>",
      )
      .join("") +
    '<div id=hint role=status></div><button id=commit onclick="commitPhoto()" disabled>Save restored photo</button></div></div>';
  scan.spots.forEach(([x, y], j) => {
    let hole = document.createElement("button");
    hole.className = "hole";
    hole.textContent = j + 1;
    hole.ariaLabel = "Space " + (j + 1);
    hole.style.cssText =
      "left:" +
      x / 3 +
      "%;top:" +
      (y / 184) * 100 +
      "%;width:16.66667%;height:21.73913%";
    hole.onclick = () => fit(j);
    hole.ondragover = (e) => {
      e.preventDefault();
      hole.classList.add("over");
    };
    hole.ondragleave = () => hole.classList.remove("over");
    hole.ondrop = (e) => {
      e.preventDefault();
      hole.classList.remove("over");
      fit(j);
    };
    $("#frame").append(hole);
  });
  scan.order.forEach((j, k) => {
    let t = document.createElement("button");
    t.className = "piece";
    t.id = "part" + j;
    t.ariaLabel = "Fragment " + (k + 1);
    t.draggable = true;
    t.innerHTML = "<canvas width=50 height=40></canvas>";
    t.onclick = () => selectPiece(j);
    t.ondragstart = (e) => {
      e.dataTransfer.setData("text/plain", "fragment");
      selectPiece(j);
    };
    $("#strip").append(t);
  });
  lab.showModal();
  updateLab();
}
function selectPiece(j) {
  chosen = j;
  lab
    .querySelectorAll(".piece")
    .forEach((t) => t.classList.toggle("chosen", t.id === "part" + j));
  $("#hint").textContent = "Choose the space that matches this fragment.";
}
function fit(j) {
  if (chosen === null) {
    $("#hint").textContent = "Pick a fragment from the tray first.";
    return;
  }
  if (chosen !== j) {
    $("#hint").textContent = "Edges don’t line up. Try another space.";
    return;
  }
  workprint.fit.push(j);
  chosen = null;
  save();
  updateLab();
}
function adjust(j, n) {
  workprint.knobs[j] = +n;
  save();
  updateLab();
}
function updateLab() {
  let diff = workprint.knobs.map((v, j) =>
    Math.abs(v - scan.target[j]) <= 3 ? 0 : v - scan.target[j],
  );
  let [noise, light, tint] = diff,
    ctx = $("#preview").getContext("2d"),
    result = ctx.createImageData(300, 184),
    d = result.data,
    src = clean.data,
    s = 147;
  for (let p = 0; p < d.length; p += 4) {
    s = (s * 16807) % 2147483647;
    let shift =
      (s / 2147483647 - 0.5) * Math.max(0, -noise) * 1.85 + light * 2.6;
    for (let j = 0; j < 3; j++) {
      let v = src[p + j];
      if (noise > 0) v += (src[p - (p % 16) + j] - v) * Math.min(1, noise / 24);
      d[p + j] = v + shift + (j === 0 ? tint * 2 : j === 2 ? -tint * 2 : 0);
    }
    d[p + 3] = 255;
  }
  ctx.putImageData(result, 0, 0);
  scan.spots.forEach(([x, y], j) => {
    let done = workprint.fit.includes(j),
      t = $("#part" + j);
    lab.querySelectorAll(".hole")[j].hidden = done;
    if (done) {
      t.disabled = true;
      t.classList.remove("chosen");
      t.draggable = false;
      t.textContent = "✓";
      return;
    }
    t.firstChild
      .getContext("2d")
      .drawImage($("#preview"), x, y, 50, 40, 0, 0, 50, 40);
  });
  diff.forEach((v, j) => {
    let o = $("#out" + j),
      m = $("#m" + j);
    o.textContent = v
      ? workprint.knobs[j] + " " + (v < 0 ? "→" : "←")
      : "✓ Clear";
    o.className = v ? "" : "good";
    m.style.width = 100 - Math.abs(v) + "%";
    m.style.background = v ? "" : "#248261";
  });
  let done = workprint.fit.length === scan.spots.length,
    ok = done && diff.every((v) => v === 0);
  $("#quality").textContent =
    "Pieces " +
    workprint.fit.length +
    "/" +
    scan.spots.length +
    " · " +
    (ok ? "READY" : diff.filter((v) => !v).length + "/3 clear");
  $("#hint").textContent = !done
    ? "Drag a fragment into a gap, or click the piece and then its space."
    : ok
      ? "All edges match. The scan is clear."
      : "Move each slider in the arrow’s direction until it reads “Clear”. Too much noise reduction smears details.";
  $("#commit").disabled = !ok;
}
function commitPhoto() {
  if ($("#commit").disabled) return;
  state.fixed.push(photoId);
  delete state.studio[photoId];
  save();
  lab.close();
  photo(photoId);
  if (win.album && !win.album.hidden) {
    album();
    focusWin("pic");
  }
}
