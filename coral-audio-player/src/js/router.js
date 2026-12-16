// Hash routes: #/home, #/playlist/<id>, #/track/<id>
const routes = {
  home: () => import("./views/home.js"),
  playlist: () => import("./views/playlist.js"),
  track: () => import("./views/track.js"),
};

let currentView = null;

async function navigate() {
  const [name = "home", id] = location.hash.replace(/^#\/?/, "").split("/");
  const loadView = routes[name] ?? routes.home;
  const view = await loadView();

  currentView?.destroy?.();
  currentView = view;
  await view.render(document.getElementById("view"), { id });
}

export function startRouter() {
  window.addEventListener("hashchange", navigate);
  navigate();
}
