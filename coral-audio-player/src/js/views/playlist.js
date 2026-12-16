import { api } from "../api.js";
import { player } from "../state/player.js";
import { queue } from "../state/queue.js";

export async function render(container, { id }) {
  const playlist = await api.getPlaylist(id);
  if (!playlist) {
    container.innerHTML = `<h1>Playlist not found</h1>`;
    return;
  }

  container.innerHTML = `
    <h1>${playlist.name}</h1>
    <ul class="track-list">
      ${playlist.tracks
        .map(
          (t) => `
        <li>
          <button data-play="${t.id}">Play</button>
          <button data-queue="${t.id}">+ Queue</button>
          <a href="#/track/${t.id}">${t.title}</a> — ${t.artist}
        </li>`
        )
        .join("")}
    </ul>
  `;

  container.querySelector(".track-list").addEventListener("click", (e) => {
    const playId = e.target.dataset.play;
    const queueId = e.target.dataset.queue;
    if (playId) player.play(playlist.tracks.find((t) => t.id === playId));
    if (queueId) queue.add(playlist.tracks.find((t) => t.id === queueId));
  });
}

export function destroy() {}
