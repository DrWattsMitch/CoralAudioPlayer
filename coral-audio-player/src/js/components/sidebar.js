import { api } from "../api.js";

export async function renderSidebar(el) {
  const playlists = await api.getPlaylists();
  el.innerHTML = `
    <a href="#/home">Home</a>
    <h4>Playlists</h4>
    ${playlists.map((p) => `<a href="#/playlist/${p.id}">${p.name}</a>`).join("")}
  `;
}
