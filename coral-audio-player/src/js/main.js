import { renderSidebar } from "./components/sidebar.js";
import { renderPlayerBar } from "./components/player-bar.js";
import { startRouter } from "./router.js";

renderSidebar(document.getElementById("sidebar"));
renderPlayerBar(document.getElementById("player-bar"));
startRouter();
