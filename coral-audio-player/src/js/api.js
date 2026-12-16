// All calls to the Rust side go through here.
// For now these return stub data; swap each one for invoke("command_name", args)
// once the Tauri commands exist.
// const { invoke } = window.__TAURI__.core;

const tracks = [
  { id: "1", title: "First Song", artist: "Someone", category: "music" },
  { id: "2", title: "Second Song", artist: "Someone Else", category: "music" },
  { id: "3", title: "Long Episode", artist: "A Podcast", category: "podcast" },
];
const playlists = [{ id: "1", name: "My Playlist", trackIds: ["1", "2"] }];

export const api = {
  async getPlaylists() {
    return playlists;
  },
  async getPlaylist(id) {
    const p = playlists.find((p) => p.id === id);
    return p && { ...p, tracks: p.trackIds.map((t) => tracks.find((x) => x.id === t)) };
  },
  async getTrack(id) {
    return tracks.find((t) => t.id === id);
  },
};
