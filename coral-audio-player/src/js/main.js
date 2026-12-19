import { renderSidebar } from "./components/sidebar.js";
import { renderPlayingQueue } from "./components/playing-queue.js";
import { renderPlayerBar } from "./components/player-bar.js";
import { startRouter } from "./router.js";

renderSidebar(document.getElementById("sidebar"));
renderPlayerBar(document.getElementById("player-bar"));
renderPlayingQueue(document.getElementById("playing-queue"));
startRouter();
