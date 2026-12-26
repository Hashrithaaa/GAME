function page(i) {
  let [id, title, date, body] = dossier[i];
  document.querySelector("nav").innerHTML = dossier
    .map(
      ([n, name], j) =>
        '<button aria-pressed="' +
        (i === j) +
        '" onclick="page(' +
        j +
        ')">' +
        n +
        " &nbsp;" +
        name +
        "</button>",
    )
    .join("");
  document.querySelector("article").innerHTML =
    "<header>GS–99–041 &nbsp; / &nbsp; E. VALE<b>FAMILY COPY</b></header><h1>" +
    title +
    "</h1>" +
    date +
    " • North Spit<p>" +
    body +
    "</p><footer><button " +
    (!i ? "disabled" : "") +
    ' onclick="page(' +
    (i - 1) +
    ')">← Prev</button>' +
    id +
    " / 06<button " +
    (i === 5 ? "disabled" : "") +
    ' onclick="page(' +
    (i + 1) +
    ')">Next →</button></footer>';
  scrollTo(0, 0);
}
page(0);
addEventListener("keydown", (e) => {
  if (e.key === "Escape") parent.document.getElementById("records").close();
});
