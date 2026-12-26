let z = 10,
  win = {},
  front = "",
  audioCtx,
  source;
function stop() {
  if (source) {
    source.stop();
    source = null;
  }
}
function closeWin(id) {
  if (id === "radio") stop();
  win[id]?.remove();
  delete win[id];
  focusWin();
}
function focusWin(id) {
  front =
    id ||
    Object.keys(win)
      .filter((k) => !win[k].hidden)
      .sort((a, b) => win[b].style.zIndex - win[a].style.zIndex)[0] ||
    "";
  if (front) {
    win[front].hidden = false;
    win[front].style.zIndex = ++z;
  }
  $("#tasks").innerHTML = Object.entries(win)
    .map(([k, v]) => {
      v.classList.toggle("active", k === front);
      return (
        '<button title="' +
        v.titleText +
        '" class="' +
        (front === k ? "down" : "") +
        '" onclick="toggleWin(\'' +
        k +
        "')\">" +
        I[v.num] +
        "<span>" +
        v.titleText +
        "</span></button>"
      );
    })
    .join("");
}
function toggleWin(id) {
  if (front === id) {
    if (id === "radio") {
      stop();
      $("#play").textContent = "▶ Listen";
    }
    win[id].hidden = true;
    focusWin();
  } else focusWin(id);
}
function place(v, x, y) {
  v.style.left =
    Math.max(0, Math.min(desk.clientWidth - v.offsetWidth, x)) + "px";
  v.style.top =
    Math.max(0, Math.min(desk.clientHeight - v.offsetHeight, y)) + "px";
}
function openWin(id, n, t, html, width = 540, x, y) {
  let v = win[id],
    old = v && !v.hidden;
  if (!v) {
    v = document.createElement("section");
    v.className = "box " + (id === "note" ? "note" : "");
    desk.append(v);
    win[id] = v;
    v.onpointerdown = () => {
      if (front !== id) focusWin(id);
    };
  }
  v.hidden = false;
  v.num = n;
  v.titleText = t;
  v.style.width = width + "px";
  v.innerHTML =
    "<header>" +
    I[n] +
    "<span>" +
    t +
    '</span><button title="Minimize">–</button><button title="Close">×</button></header><div class=body>' +
    html +
    "</div>";
  let h = v.firstChild;
  h.children[2].onclick = () => toggleWin(id);
  h.lastChild.onclick = () => closeWin(id);
  h.onpointerdown = (e) => {
    if (e.target.closest("button")) return;
    let dx = e.clientX - v.offsetLeft,
      dy = e.clientY - v.offsetTop;
    h.setPointerCapture(e.pointerId);
    h.onpointermove = (m) => place(v, m.clientX - dx, m.clientY - dy);
    h.onlostpointercapture = () => (h.onpointermove = null);
  };
  let W = desk.clientWidth,
    H = desk.clientHeight;
  place(
    v,
    old ? v.offsetLeft : (x ?? (W - v.offsetWidth) / 2 + (z % 5) * 8),
    old ? v.offsetTop : (y ?? Math.max(8, (H - v.offsetHeight) / 2 - 20)),
  );
  focusWin(id);
  return v;
}
