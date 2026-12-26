const launch = [
  () => folder(),
  () => inbox(),
  () => net(),
  album,
  notes,
  () => folder(true),
  null,
  radio,
  null,
  () => gps(),
];
function shortcut(i) {
  return (
    '<button class=icon onclick="launch[' +
    i +
    ']()">' +
    I[i] +
    apps[i] +
    "</button>"
  );
}
$("#icons").innerHTML = [9, 0, 1, 2, 3, 7, 5].map(shortcut).join("");
$("#start").innerHTML = I[6] + " Start";
$("#tray").innerHTML = I[7] + " &nbsp; 6:12 AM";
$("#tray").title = "Sunday, 31 October 1999";
$("#tray").onclick = () =>
  openWin(
    "clock",
    6,
    "Date and Time",
    "<div class=reader>Sunday, 31 October 1999<br>06:12 AM • North Spit<br><br>Clock battery depleted.</div>",
    270,
  );
$("#start").onclick = () => {
  let m = $("#menu");
  if (m) return m.remove();
  m = document.createElement("div");
  m.className = "box";
  m.id = "menu";
  m.innerHTML =
    "<b>✦ &nbsp; Tide OS 99</b>" +
    [9, 0, 1, 2, 3, 4, 7, 5]
      .map(
        (i) =>
          '<button onclick="launch[' +
          i +
          ']();this.parentNode.remove()">' +
          I[i] +
          apps[i] +
          "</button>",
      )
      .join("") +
    '<button onclick="Object.keys(win).forEach(closeWin);this.parentNode.remove()">Show desktop</button><button onclick="about();this.parentNode.remove()">About this laptop</button>';
  desk.append(m);
};
function about() {
  openWin(
    "about",
    6,
    "About this laptop",
    "<div class=reader><h3>Low Tide</h3>Nell Vale’s laptop • North Spit, 1999<br>Family archive assembled by Kit Vale. All people, places and case records are fictional.<hr>Single-click icons to open. Drag title bars to move windows. Use the arrow keys to browse photos. Radio audio recreates the horns and static. Voices are transcribed.<br><br>Changes are saved in this browser when local storage is available.</div><button onclick=\"if(confirm('Reset all read, restored and repaired items?')){try{localStorage.removeItem('lowTideCase99')}catch{}location.reload()}\">Reset laptop</button>",
    395,
  );
}
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("#menu,#start")) $("#menu")?.remove();
});
onkeydown = (e) => {
  if (lab.open || document.querySelector("#records")?.open) return;
  if (e.key === "Escape") {
    if ($("#menu")) $("#menu").remove();
    else if (front) closeWin(front);
  } else if (front === "pic" && ["ArrowLeft", "ArrowRight"].includes(e.key))
    photo(state.index + (e.key === "ArrowLeft" ? -1 : 1));
};
onresize = () => {
  wallpaper();
  Object.values(win).forEach((v) => place(v, v.offsetLeft, v.offsetTop));
};
notes();
photo(state.index);
