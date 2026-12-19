import { api } from "../api.js";

export async function renderPlayingQueue(el) {
  el.innerHTML = `
    <h1>Now Playing</h1>
  `;
}
