const apps = [
    "My Files",
    "Mail",
    "Internet",
    "Photos",
    "Notes",
    "Recycle Bin",
    "Start",
    "Radio",
    "Archive",
    "GPS",
  ],
  ink = "#241d43",
  white = "#fffef6";
function icon(i) {
  let a = document.createElement("canvas");
  setup(a, 24, 24, 3);
  function rect(x, y, w, h, k) {
    b(x, y, w, h, ink);
    b(x + 1, y + 1, w - 2, h - 2, k);
  }
  if (i === 0) {
    rect(1, 4, 10, 15, "#ffc550");
    rect(1, 6, 21, 14, "#ffb146");
    rect(4, 7, 16, 10, white);
    for (let j = 0; j < 11; j++) b(3 - j * 0.19, 10 + j, 21, 1, ink);
    for (let j = 1; j < 10; j++)
      b(4 - j * 0.19, 10 + j, 19, 1, j == 1 ? "#fff7ae" : "#ffdc68");
  }
  if (i === 1) {
    rect(1, 5, 22, 15, "#fffce6");
    for (let x of [2, 21]) {
      line(x, 18, 12, 11, "#947898");
      line(x, 6, 12, 14, ink);
    }
    b(6, 6, 12, 3, white);
    rect(10, 12, 5, 4, "#ff7890");
  }
  if (i === 2) {
    oval(12, 12, 10, 10, ink);
    oval(12, 12, 9, 9, "#4492ee");
    oval(11, 11, 8, 8, "#58d6ff");
    for (let j of [5, 10, 15]) b(5, j, 15, 1, "#3173c6");
    oval(8, 8, 4, 3, "#68d78f");
    oval(10, 13, 2, 4, "#69ca73");
    oval(17, 11, 3, 2, "#77e48b");
    line(1, 19, 22, 5, ink, 2);
    line(1, 19, 22, 5, "#fff48e");
    b(7, 5, 3, 1, white);
  }
  if (i === 3) {
    rect(5, 2, 18, 16, "#ffd15e");
    rect(1, 6, 20, 15, white);
    b(3, 8, 16, 11, "#80ceff");
    oval(15, 11, 2, 2, "#ffff87");
    for (let j = 0; j < 7; j++) b(8 - j, 12 + j, 1 + 2 * j, 1, "#388d78");
    for (let j = 0; j < 5; j++) b(14 - j, 14 + j, 1 + 2 * j, 1, "#78d786");
  }
  if (i === 4) {
    rect(3, 3, 17, 19, "#fff189");
    for (let j = 5; j < 19; j += 4) b(j, 1, 2, 5, ink);
    for (let j = 9; j < 20; j += 3) b(6, j, 10, 1, "#dc976c");
    line(12, 17, 21, 8, ink, 3);
    line(13, 17, 21, 9, "#fa7054", 2);
  }
  if (i === 5) {
    rect(5, 5, 15, 17, "#dfecfa");
    rect(9, 1, 7, 4, white);
    rect(3, 4, 19, 4, white);
    for (let j = 8; j < 19; j += 4) b(j, 9, 2, 11, "#787c9a");
    b(6, 20, 13, 1, "#9495b9");
  }
  if (i === 6) {
    for (let j = 0; j < 11; j++) {
      let d = Math.round(j < 5 ? j * 0.45 : 2 + (j - 5) * 1.6);
      b(11 - d, 1 + j, d * 2 + 1, 1, ink);
      b(11 - d, 22 - j, d * 2 + 1, 1, ink);
      if (j > 2) b(12 - d, j + 1, d * 2 - 1, 22 - 2 * j, "#b18afa");
    }
    b(10, 9, 3, 6, white);
    b(9, 11, 5, 2, white);
  }
  if (i === 7) {
    line(5, 7, 17, 1, ink);
    rect(1, 6, 22, 15, "#f78884");
    rect(4, 8, 16, 4, white);
    oval(7, 16, 3, 3, ink);
    b(13, 14, 7, 1, ink);
    b(13, 17, 7, 1, ink);
  }
  if (i === 8) {
    rect(1, 4, 10, 15, "#f07666");
    rect(1, 6, 22, 15, "#a63251");
    rect(4, 3, 16, 16, white);
    for (let j = 6; j < 13; j += 3) b(7, j, 9, 1, "#867994");
    rect(1, 11, 22, 11, "#ed6959");
    b(2, 12, 20, 1, "#ffba88");
    b(8, 15, 8, 3, white);
  }
  if (i === 9) {
    rect(1, 8, 22, 14, "#90deb3");
    line(2, 19, 14, 9, white, 2);
    line(14, 9, 21, 18, "#6497df", 2);
    oval(12, 8, 7, 7, ink);
    for (let j = 0; j < 8; j++) b(6 + j * 0.75, 10 + j, 13 - j * 1.5, 1, ink);
    oval(12, 8, 6, 6, "#fc506e");
    for (let j = 0; j < 7; j++)
      b(7 + j * 0.75, 10 + j, 11 - j * 1.5, 1, "#fc506e");
    oval(12, 8, 3, 3, white);
  }
  return a.outerHTML
    .replace(
      "<canvas",
      '<img style="image-rendering:pixelated" src="' + a.toDataURL() + '"',
    )
    .replace("</canvas>", "");
}
const I = apps.map((_, i) => icon(i));
