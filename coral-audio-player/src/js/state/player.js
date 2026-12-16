// Holds what's playing. Lives as long as the app, so it survives view changes.
const listeners = new Set();

export const player = {
  currentTrack: null,
  isPlaying: false,

  play(track) {
    this.currentTrack = track;
    this.isPlaying = true;
    notify();
  },
  toggle() {
    if (!this.currentTrack) return;
    this.isPlaying = !this.isPlaying;
    notify();
  },
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};

function notify() {
  listeners.forEach((fn) => fn(player));
}
