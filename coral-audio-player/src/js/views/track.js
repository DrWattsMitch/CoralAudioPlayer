import { api } from "../api.js";
import { player } from "../state/player.js";

export async function render(container, { id }) {
  const track = await api.getTrack(id);
  if (!track) {
    container.innerHTML = `<h1>Track not found</h1>`;
    return;
  }

  container.innerHTML = `
    <h1>${track.title}</h1>
    <p>${track.artist}</p>
    <p>Category: ${track.category}</p>
    <button id="play-track">Play</button>
  `;
  container.querySelector("#play-track").addEventListener("click", () => player.play(track));
}

export function destroy() {}
