function photo(i) {
  state.index = i = (i + 5) % 5;
  save();
  let damaged = [0, 1, 4].includes(i) && !state.fixed.includes(i),
    w = desk.clientWidth,
    h = desk.clientHeight,
    size = Math.min(620, Math.max(390, w * 0.447), (h - 108) * 1.58);
  let v = openWin(
    "pic",
    3,
    pics[i] + " — Photo Viewer",
    `<div class=bar><button onclick="photo(${i - 1})" title="Previous">◀</button><button onclick="photo(${i + 1})" title="Next">▶</button><button onclick="album()">Thumbnails</button>${damaged ? '<button class=push onclick="repair()">✦ Photo Lab</button>' : ""}</div><div class="well photo" onclick="zoomPhoto()"><canvas width=300 height=184></canvas><div class=stamp>${dates[i]}</div></div><div class=status><span>${i + 1} of 5 &nbsp; | &nbsp; 300 × 184</span><span style="color:${damaged ? "#98354c" : "#28605a"}">${damaged ? "⚠ Corrupt data" : state.fixed.includes(i) ? "Repaired" : "JPEG image"}</span></div>`,
    size,
    w < 750 ? Math.max(2, (w - size) / 2) : w * 0.19,
    h * 0.17,
  );
  v.big = false;
  draw(v.querySelector("canvas"), i);
  place(v, v.offsetLeft, v.offsetTop);
}
function zoomPhoto() {
  let v = win.pic;
  if (v.big) {
    v.big = false;
    photo(state.index);
  } else {
    v.big = true;
    v.style.width =
      Math.min(desk.clientWidth - 8, (desk.clientHeight - 120) * 1.6) + "px";
    place(v, (desk.clientWidth - v.offsetWidth) / 2, 6);
  }
}
function album() {
  let v = openWin(
    "album",
    3,
    "Photos",
    "<div class=grid>" +
      pics
        .map(
          (p, i) =>
            '<button onclick="photo(' +
            i +
            ')"><canvas></canvas>' +
            p +
            "</button>",
        )
        .join("") +
      "</div>",
    440,
  );
  v.querySelectorAll("canvas").forEach((a, i) => draw(a, i));
}
