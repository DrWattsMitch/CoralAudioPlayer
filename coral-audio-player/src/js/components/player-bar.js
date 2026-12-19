import { player } from "../state/player.js";
import { queue } from "../state/queue.js";

export function renderPlayerBar(el) {
  el.innerHTML = `
    <link rel="stylesheet" href="styles/components/player-bar.css" />
    <div id="player-bar-container">
      ${playerBarActiveContent}
      ${playerBarControls}
      ${playerBarMiscControls}
    </div>
  `;

  el.querySelector("#btn-toggle-play").addEventListener("click", () => player.toggle());
  el.querySelector("#btn-next").addEventListener("click", () => {
    const next = queue.next();
    if (next) player.play(next);
  });

  player.subscribe(({ currentTrack, isPlaying }) => {
    el.querySelector("#btn-toggle-play").textContent = isPlaying ? "Pause" : "Play";
    el.querySelector("#now-playing").textContent = currentTrack
      ? `${currentTrack.title} — ${currentTrack.artist}`
      : "Nothing playing";
  });
}

const playerBarActiveContent = `
  <div class="player-bar-element">
    <div class="horizontal-container">
      <img class="album-thumbnail" src="assets/default-album-image.png" alt="Album art">
      <div class="vertical-container">
        <div class="song-title">Song Title Here</div>
        <div class="artist-label">Artist Here</div>
      </div>
    </div>
  </div>
`

const playerBarControls = `
  <div class="player-bar-element">
    <div class="vertical-container">
      <div class="horizontal-container">
        <button id="btn-toggle-shuffle">Shuffle</button>
        <button id="btn-previous">Previous</button>
        <button id="btn-toggle-play">Play</button>
        <button id="btn-next">Next</button>
        <button id="btn-toggle-loop">Loop</button>
      </div>
      <div class="horizontal-container">
        <span class="time-display">0:00</span>
        <input type="range" id="track-seek-bar" value="0" min="0" max="100" step="0.1">
        <span class="time-display">0:00</span>
      </div>
    </div>
  </div>
`

const playerBarMiscControls = `
  <div class="player-bar-element">
    <div class="horizontal-container">
      <button id="btn-view-queue" class="player-bar-button">
        <img src="assets/icon-queue.svg" type="image/svg" width="100%" height="100%">
      </button>
      <button id="btn-toggle-mute" class="player-bar-button">
        <img src="assets/icon-volume.svg" type="image/svg" width="100%" height="100%">
      </button>
      <input type="range" id="volume-slider" value="0" min="0" max="100" step="1">
    </div>
  </div>
`