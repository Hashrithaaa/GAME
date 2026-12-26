function wallpaper() {
  let w = Math.max(370, Math.round(desk.clientWidth / 2.45)),
    h = Math.max(260, Math.round(desk.clientHeight / 2.45)),
    y = Math.floor(h * 0.68),
    x = Math.floor(w * 0.696),
    l = Math.floor(w * 0.878);
  setup(sky, w, h, 132);
  grad(0, y, "#272461", "#59419a", "#a162bd", "#f68caa", "#ffc287");
  stars(w, y * 0.65, Math.floor(w * 0.37));
  for (let j = 0; j < 38; j++) {
    let X = r(w),
      Y = r(y * 0.82) + y * 0.15,
      s = 6 + r(17);
    for (let i = 0; i < 18; i++) {
      let a = X + r(65),
        d = Y - r(9),
        m = 1 + r(4);
      oval(a, d, s, m, "#f59bd342");
      b(a - s, d + m, s * 2, 1, "#ffcfbd51");
    }
  }
  oval(x, y - 16, 30, 30, "#ffb77055");
  oval(x, y - 16, 25, 25, "#fff0b1");
  for (let i = 0; i < 5; i++)
    b(x - 26, y - 19 + i * 5, 53, 1 + i * 0.32, "#ffad94");
  coast(w, y, "#a8679e", 14);
  sea(w, h, y, x, false);
  for (let j = 0; j < 8; j++) {
    let a = x + 13 + r(66),
      d = y - 50 - r(39);
    line(a - 3, d, a, d + 2, "#433564");
    line(a, d + 2, a + 3, d, "#433564");
  }
  let k = "#29234f",
    p = y - 9;
  for (let i = l - 45; i < w; i++) {
    let a = Math.max(
      0,
      Math.floor((i - l + 45) * 0.47 + 3 * Math.sin(i * 0.15) + r(3)),
    );
    b(i, y + 10 - a, 1, a + 3, k);
  }
  for (let i = 0; i < 22; i++) pine(l + 22 + r(w - l), p + 3, 15 + r(41), k);
  for (let i = 0; i < 43; i++) {
    let a = 5 + i * 0.085;
    b(l - a, p - 43 + i, 2 * a + 1, 1, k);
    b(l - a + 1, p - 43 + i, a, 1, i > 12 && i < 23 ? "#a34970" : "#ffba96");
  }
  b(l - 8, p - 45, 17, 3, k);
  b(l - 5, p - 55, 11, 11, k);
  b(l - 4, p - 54, 8, 8, "#ffefaf");
  b(l, p - 54, 1, 8, k);
  for (let i = 0; i < 8; i++) b(l - i, p - 63 + i, i * 2 + 1, 1, k);
  b(l, p - 67, 1, 5, k);
  for (let i = 1; i < 117; i++)
    b(l - 4 - i, p - 53 - i * 0.13, 1, 6 + i * 0.24, "#fff6ab29");
  for (let i = 0; i < 3; i++) b(l - 2, p - 37 + i * 13, 2, 5, k);
  for (let i = 0; i < w; i++) {
    let a =
      Math.max(
        0,
        Math.round((i - w * 0.7) * 0.36 + Math.cos(i * 0.074) * 5),
        Math.round((w * 0.33 - i) * 0.44),
      ) + r(6);
    b(i, h - a, 1, a, "#18183b");
  }
  for (let i = 0; i < 68; i++) {
    let a = r(w * 0.23);
    pine(
      i % 2 ? a : w - a,
      h,
      Math.max(6, Math.floor(h * 0.49 - a * 0.81 + r(38))),
      "#18183b",
    );
  }
}
wallpaper();
