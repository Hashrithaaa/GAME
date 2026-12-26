let state = { read: [], fixed: [], saved: [], index: 0, freq: 935 };
try {
  Object.assign(state, JSON.parse(localStorage.lowTideCase99 || "{}"));
} catch {}
if (!state.studio) {
  state.studio = {};
  state.fixed = [];
}
function save() {
  try {
    localStorage.lowTideCase99 = JSON.stringify(state);
  } catch {}
}
