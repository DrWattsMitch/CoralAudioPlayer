// Play queue. Same lifetime as the player state.
export const queue = {
  items: [],
  add(track) {
    this.items.push(track);
  },
  next() {
    return this.items.shift() ?? null;
  },
};
