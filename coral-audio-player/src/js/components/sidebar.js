import { api } from "../api.js";

export async function renderSidebar(el) {
  const playlists = await api.getPlaylists();
  el.innerHTML = `
    <a href="#/home">Home</a>
    <h4>Playlists</h4>
    ${playlists.map((p) => generatePlaylistItem(p)).join("")}
  `;
}

function generatePlaylistItem(p) {
  const n = p.trackIds.length;
  return `
    <a class="playlist-item" href="#/playlist/${encodeURIComponent(p.id)}">
      <img class="playlist-item_thumb" src="${escapeHtml(p.coverUrl ?? DEFAULT_COVER)}"
           alt="" width="40" height="40" loading="lazy" />
      <span class="playlist-item__text">
        <span class="playlist-item_title">${escapeHtml(p.name)}</span>
        <span class="playlist-item_subtitle">Playlist - ${n} ${n === 1 ? "track" : "tracks"}</span>
      </span>
    </a>
  `;
  // <div class="horizontal-container">
  //   <img class="thumbnail-small"/>
  //   <div class="vertical-container">
  //     <h1 class="playlist-title"/>
  //     <h2 class="playlist-description/>
  //   </div>
  // </div>
}