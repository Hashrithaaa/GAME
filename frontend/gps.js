function gps(i = 4) {
  let a = points[i];
  let v = openWin(
    "gps",
    9,
    "GPS — Nell Vale",
    '<div class=bar>31 OCT 1999 &nbsp; • &nbsp; TRACK 07 </div><canvas id=map width=440 height=225 style="width:100%;cursor:crosshair"></canvas><div class="reader report" style="padding:10px"><b>' +
      a[2] +
      " &nbsp; " +
      a[5] +
      '</b><br><strong style="color:#98354c">' +
      a[3] +
      " &nbsp; " +
      a[4] +
      '</strong></div><div class=bar><button onclick="gps(' +
      Math.max(0, i - 1) +
      ')">◀</button><input aria-label="Track point" style="flex:1;min-width:40px" type=range min=0 max=4 value=' +
      i +
      ' onchange="gps(+this.value)"><button onclick="gps(' +
      Math.min(4, i + 1) +
      ')">▶</button><button onclick="photo(4)">Camera 03</button></div><div class=status>Fictional chart · Estimated error ±35 m</div>',
    465,
  );
  let aMap = v.querySelector("canvas");
  setup(aMap, 440, 225, 47);
  b(0, 0, 440, 225, "#244868");
  for (let x = 0; x < 440; x++) {
    let d = Math.floor(
      87 + 18 * Math.cos(x * 0.043) + 9 * Math.sin(x * 0.081) + r(5),
    );
    if (x > 123 && x < 310) d = Math.max(d, 170 - Math.abs(x - 219) * 0.33);
    b(x, 0, 1, d + 5, "#56919b");
    b(x, 0, 1, d + 1, "#dfce96");
    b(x, 0, 1, d - 3, "#7f9e82");
  }
  for (let j = 0; j < 440; j += 22) {
    b(j, 0, 1, 225, "#132e4444");
    b(0, j, 440, 1, "#132e4444");
  }
  line(210, 106, 326, 72, "#e5dbb1", 4);
  b(324, 72, 8, 111, "#d6cfaf");
  b(48, 135, 114, 11, "#d6cfaf");
  for (let j = 0; j < 4; j++) {
    let p = points[j],
      q = points[j + 1];
    line(p[0], p[1], q[0], q[1], "#33263e", 5);
    line(p[0] + 1, p[1] + 1, q[0] + 1, q[1] + 1, "#ffb281", 3);
  }
  for (let p of points) {
    oval(p[0], p[1], 5, 5, ink);
    oval(p[0], p[1], 3, 3, white);
  }
  oval(a[0], a[1], 9, 9, white);
  oval(a[0], a[1], 7, 7, "#ca324f");
  oval(a[0], a[1], 2, 2, white);
  c.font = "bold 14px monospace";
  for (let [t, x, y] of [
    ["WEST PIER", 30, 171],
    ["EAST QUAY", 298, 203],
    ["LIGHTHOUSE", 203, 33],
    ["N ↑", 390, 25],
    ["GREY SOUND", 147, 210],
  ]) {
    c.fillStyle = ink;
    c.fillText(t, x + 1, y + 1);
    c.fillStyle = white;
    c.fillText(t, x, y);
  }
  aMap.onclick = (e) => {
    let x = (e.offsetX * 440) / aMap.clientWidth,
      y = (e.offsetY * 225) / aMap.clientHeight;
    let ds = points.map((p) => Math.hypot(p[0] - x, p[1] - y));
    gps(ds.indexOf(Math.min(...ds)));
  };
}
