// Plays the three-door game for real: hide a prize, pick a door, let the host open an empty
// one, then see whether staying or switching would have won.
const pick = (n) => Math.floor(Math.random() * n);

export function hostOpens(prize, mine) {
  const empty = [0, 1, 2].filter((d) => d !== prize && d !== mine);
  return empty[pick(empty.length)];
}

export function playMany(games, tally) {
  for (let i = 0; i < games; i++) {
    const prize = pick(3), mine = pick(3), opened = hostOpens(prize, mine);
    const other = [0, 1, 2].find((d) => d !== mine && d !== opened);
    tally.games++;
    if (mine === prize) tally.stay++;
    if (other === prize) tally.change++;
  }
  return tally;
}
export const newPrize = () => pick(3);
