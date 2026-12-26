const pics = [
    "PIER_04.JPG",
    "KITCHEN.JPG",
    "TOWER.JPG",
    "LAST_DAY.JPG",
    "CAM_0602.JPG",
  ],
  dates = ["08 14 '97", "09 03 '98", "10 21 '99", "10 30 '99", "10 31 '99"];
function draw(a, i, original = false) {
  setup(a, 300, 184, 281 + i);
  let k = "#10182a",
    f = "#f5aa65";
  grad(
    0,
    105,
    ...[
      ["#0e1741", "#25638c", "#68c9c4", "#ffcd95"],
      ["#c48368", "#ffdc97"],
      ["#474262", "#f58b79"],
      ["#586579", "#e5ddc1"],
      ["#281f50", "#c04b77", "#ffb77c"],
    ][i],
  );
  stars(300, 70, 123);
  oval(215, 46, 29, 29, "#ffffd610");
  oval(215, 46, 24, 24, "#ffffd619");
  oval(215, 46, 19, 19, "#fff9d5");
  for (let j = 0; j < 48; j++)
    b(r(300), 53 + r(45), 10 + r(54), 1 + r(2), "#ffeac839");
  coast(300, 105, "#395270", 16);
  sea(300, 184, 105, 215, true);
  function person(x, y, s, hair, coat) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    oval(0, -39, 8, 10, hair);
    oval(0, -43, 7, 7, hair);
    oval(0, -17, 13, 18, coat);
    b(-12, -15, 25, 15, coat);
    line(-10, -27, -17, -2, coat, 4);
    line(9, -27, 16, -2, coat, 4);
    line(8, -29, 12, -9, "#ffdc904f");
    b(-10, -34, 21, 4, "#972e45");
    b(7, -47, 1, 10, f);
    c.restore();
  }
  if (i === 0) {
    for (let j = 0; j < 33; j++) pine(r(68), 107, 18 + r(53), k);
    for (let j = 0; j < 6; j++) {
      b(j * 42 - 12, 147, 8, 39, k);
      line(j * 42, 177, j * 42 + 24, 147, k, 4);
    }
    b(0, 144, 231, 10, k);
    b(0, 144, 230, 1, "#dda378");
    for (let j = 0; j < 3; j++) {
      b(20 + j * 91, 123, 8, 31, k);
      b(20 + j * 91, 123, 8, 1, f);
    }
    person(128, 144, 1.16, k, "#1e2639");
    person(158, 144, 0.95, "#331f30", "#b84740");
    for (let j = 0; j < 7; j++)
      line(151, 107 + j, 126, 117 + j * 0.5, "#e45148");
    line(20, 126, 63, 134, k, 2);
    line(63, 134, 111, 126, k, 2);
  } else if (i === 1) {
    b(0, 0, 300, 184, "#86534a");
    b(22, 0, 133, 115, "#ffd991");
    b(81, 0, 6, 116, k);
    b(22, 63, 133, 5, k);
    b(0, 121, 300, 63, "#382338");
    person(65, 122, 2, "#392338", "#3e5057");
    b(124, 84, 132, 64, k);
    b(129, 89, 122, 54, "#a96241");
    b(134, 95, 112, 16, "#ffefa6");
    for (let j = 0; j < 10; j++) b(135, 114 + j * 3, 67, 1, k);
    oval(225, 127, 12, 12, k);
    b(224, 117, 2, 8, white);
    c.fillStyle = k;
    c.font = "bold 12px monospace";
    c.fillText("FM    88.4", 145, 107);
  } else if (i === 2) {
    for (let j = 0; j < 130; j++) {
      let a = 16 + j * 0.11;
      b(140 - a, 40 + j, 2 * a, 1, j > 41 && j < 72 ? "#8c3546" : "#e0b99b");
      b(140 + a * 0.23, 40 + j, a * 0.77, 1, "#2b1a415e");
    }
    b(117, 36, 46, 6, k);
    b(125, 13, 30, 24, k);
    b(128, 16, 24, 18, "#ffef88");
    line(140, 0, 118, 13, k, 4);
    line(140, 0, 159, 13, k, 4);
    b(0, 158, 300, 26, k);
    person(202, 166, 1.5, k, "#b64a43");
  } else if (i === 3) {
    b(0, 0, 300, 184, "#53474b");
    b(35, 0, 210, 169, "#c1ad91");
    b(95, 0, 90, 169, "#3d3743");
    b(0, 162, 300, 22, "#302531");
    b(60, 44, 109, 72, "#fff4cc");
    c.fillStyle = k;
    c.font = "bold 13px monospace";
    ["STATION 06", "AUTOMATED", "30 OCT 1999"].forEach((t, j) =>
      c.fillText(t, 70, 64 + j * 19),
    );
    b(181, 111, 74, 53, "#af774e");
    b(214, 111, 8, 53, "#d69864");
  } else {
    grad(0, 90, "#343853", "#b18084", "#ffd7ad");
    coast(300, 94, "#50516a", 11);
    sea(300, 184, 94, 175, true);
    for (let x = 4; x < 300; x += 55) {
      b(x, 118, 8, 66, k);
      line(x + 6, 159, x + 44, 127, k, 4);
    }
    b(0, 119, 300, 11, k);
    b(0, 117, 300, 2, "#d29479");
    for (let x = 4; x < 300; x += 55) b(x, 84, 4, 34, k);
    b(0, 87, 300, 3, k);
    person(151, 117, 1.08, k, "#ce443f");
    line(144, 82, 120, 90, "#fc694d", 4);
    b(48, 24, 6, 127, k);
    b(14, 53, 78, 44, k);
    b(16, 55, 74, 40, "#ffdf9f");
    c.fillStyle = k;
    c.font = "bold 12px monospace";
    c.fillText("WEST PIER", 21, 70);
    c.fillText("OPEN", 38, 88);
    b(210, 105, 27, 12, "#b78d5c");
    b(218, 101, 10, 5, k);
    b(213, 108, 20, 5, k);
    c.fillStyle = white;
    c.fillText("HARBOUR 03    06:02:11", 113, 18);
  }
  for (let j = 0; j < 16000; j++)
    b(r(300), r(184), 1, 1, r(2) ? "#fffadd14" : "#180a291c");
  if (!original && [0, 1, 4].includes(i) && !state.fixed.includes(i)) {
    for (let y of [13, 68, 73, 116, 119, 150, 165]) {
      let h = 1 + r(6);
      c.drawImage(a, 0, y, 300, h, r(54) - 27, y, 300, h);
      for (let j = 0; j < 9; j++)
        b(
          r(300),
          y + r(h),
          r(75),
          1 + r(3),
          ["#ff3aad77", "#29fff985", "#181455aa"][r(3)],
        );
    }
    for (let [x, y] of scans[i].spots) {
      b(x, y, 50, 40, "#231f3c");
      for (let u = 0; u < 40; u += 4) b(x, y + u, 50, 1, "#493f66");
    }
  }
}
