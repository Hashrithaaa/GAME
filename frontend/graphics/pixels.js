let c, seed;
function setup(a, w, h, s) {
  a.width = w;
  a.height = h;
  c = a.getContext("2d");
  seed = s;
}
function r(n) {
  seed = (seed * 16807) % 2147483647;
  return Math.floor((seed / 2147483647) * n);
}
function b(x, y, w, h, k) {
  c.fillStyle = k;
  c.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
}
function line(x, y, X, Y, k, t = 1) {
  let d = Math.max(Math.abs(X - x), Math.abs(Y - y), 1);
  for (let i = 0; i <= d; i++)
    b(x + ((X - x) * i) / d, y + ((Y - y) * i) / d, t, t, k);
}
function oval(x, y, w, h, k) {
  for (let i = -h; i <= h; i++) {
    let a = Math.round(w * Math.sqrt(1 - (i * i) / h / h));
    b(x - a, y + i, 2 * a + 1, 1, k);
  }
}
function grad(y, h, ...colors) {
  let g = c.createLinearGradient(0, y, 0, y + h);
  colors.forEach((k, i) => g.addColorStop(i / (colors.length - 1), k));
  b(0, y, c.canvas.width, h, g);
}
function pine(x, y, h, k) {
  b(x - 1, y - h, 2, h, k);
  for (let i = 2; i < h * 0.88; i++) {
    let a = i * 0.19 * (1 - (i % 8) / 17);
    b(x - a - r(3), y - h + i, a * 2 + r(5), 2, k);
  }
}
function stars(w, h, n) {
  for (let i = 0; i < n; i++) {
    let x = r(w),
      y = r(h);
    b(x, y, 1, 1, "#fffadc");
    if (i % 15 == 0) {
      b(x - 2, y, 5, 1, "#ffe9d6aa");
      b(x, y - 2, 1, 5, "#fffbe9bb");
    }
  }
}
function sea(w, h, y, x, night) {
  grad(
    y,
    h - y,
    ...(night
      ? ["#62bfc0", "#265579", "#131933"]
      : ["#ffa29d", "#a26bb2", "#55458e", "#2d295e"]),
  );
  for (let i = 0; i < w * 2; i++) {
    let a = r(w),
      d = r(h - y);
    b(a, y + d, 1 + r(14), 1, r(2) ? "#241f582f" : "#fffddd36");
  }
  for (let i = 0; i < w; i++) {
    let d = r(h - y);
    b(
      x + (r(90) - 45) * (0.35 + (d / h) * 2),
      y + d,
      1 + r(10),
      1,
      night ? "#defff796" : "#ffe79caa",
    );
  }
}
function coast(w, y, k, a) {
  let z = 0;
  for (let i = 0; i < w; i++) {
    z = z * 0.93 + r(3) - 1;
    let h = Math.max(
      0,
      Math.round(
        a *
          (0.45 + 0.29 * Math.sin(i * 0.043 + a) + 0.3 * Math.cos(i * 0.018)) +
          z,
      ),
    );
    b(i, y - h, 1, h, k);
  }
}
