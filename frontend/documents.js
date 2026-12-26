function notes() {
  openWin(
    "note",
    4,
    "Sticky Note",
    "<div class=paper><b>Nell Vale</b><br>1982 – 1999<br><br>They said she was<br>at the ferry. Then I<br>found her GPS.<br> &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; — Kit</div>",
    242,
    desk.clientWidth * 0.667,
    desk.clientHeight * 0.095,
  );
}
function folder(trash = false) {
  let rows = files
    .map(([name], i) => {
      let deleted = i >= 4 && !state.saved.includes(i);
      return trash !== deleted
        ? ""
        : `<button class=row onclick="${trash ? "restore(" + i + ")" : "doc(" + i + ")"}">${I[4]}${name}<small>${trash ? "↶ Restore" : "Open"}</small></button>`;
    })
    .join("");
  openWin(
    trash ? "bin" : "files",
    trash ? 5 : 0,
    trash ? "Recycle Bin" : "My Files",
    `<div class=bar>${trash ? "Deleted items" : "C: &#92; Nell &#92; Documents"}</div><div class=list>${rows || "<p> &nbsp; Recycle Bin is empty.</p>"}</div>${trash ? '<div class=bar><button onclick="folder()">My Files</button></div>' : '<div class=bar><button onclick="album()">Photos</button><button onclick="radio()">Radio.exe</button></div>'}`,
    413,
  );
}
function doc(i) {
  openWin(
    "doc" + i,
    4,
    files[i][0] + " — Notepad",
    '<div class="reader mono">' + files[i][1] + "</div>",
    455,
  );
}
function restore(i) {
  state.saved.push(i);
  save();
  folder(true);
  if (win.files) folder();
  doc(i);
}
function inbox(f = 0, m = -1) {
  if (m >= 0 && !state.read.includes(m)) {
    state.read.push(m);
    save();
  }
  let rows = mail
    .map(([title, who, date, body, box], i) =>
      box !== f
        ? ""
        : `<button class="row ${i === m ? "sel" : ""}" onclick="inbox(${f},${i})">${!state.read.includes(i) && !f ? "● " : ""}${who} &nbsp; ${title}<small>${date}</small></button>`,
    )
    .join("");
  let a = mail[m];
  openWin(
    "mail",
    1,
    "Mail — nell@spit.fm",
    "<div class=bar>" +
      ["Inbox", "Sent", "Drafts"]
        .map(
          (t, i) =>
            '<button class="' +
            (i === f ? "down" : "") +
            '" onclick="inbox(' +
            i +
            ')">' +
            t +
            "</button>",
        )
        .join("") +
      "</div><div class=list>" +
      rows +
      "</div>" +
      (a
        ? "<div class=reader><h3>" +
          a[0] +
          "</h3>" +
          a[1] +
          " • " +
          a[2] +
          "<hr>" +
          a[3] +
          "</div>"
        : "<div class=status>Offline · Local messages</div>"),
    590,
  );
}
function net(i = -1) {
  let a = pages[i];
  openWin(
    "net",
    2,
    "Internet — Offline",
    '<div class=bar><button onclick="net()">◀ History</button> ' +
      (a ? "http://" + a[2] : "Recently visited") +
      "</div>" +
      (a
        ? '<div class="reader web"><h3>' +
          a[1] +
          "</h3>" +
          a[3] +
          "</div>" +
          (i === 1 ? '<button onclick="radio()">Open Radio</button>' : "")
        : "<div class=list>" +
          pages
            .map(
              ([t, s], j) =>
                '<button class=row onclick="net(' +
                j +
                ')">' +
                t +
                " &nbsp; " +
                s +
                "</button>",
            )
            .join("") +
          "</div>") +
      "<div class=status>Cached pages only · 30–31 October 1999</div>",
    510,
  );
}
