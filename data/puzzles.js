export const puzzles = [
  {
    id: "monte",
    title: "The Monty Hall problem",
    question:
      "A prize is behind one of three doors. You pick a door, and the host, who knows where the prize is, opens a different door with nothing behind it. He offers you the last closed door: should you switch?",
    answer: "Yes. Switching wins 2 times in 3; staying wins 1 time in 3.",
    explanation:
      "Your first pick is right 1 time in 3, and nothing the host does changes that. The other 2 times in 3 the prize is behind one of the two doors you did not pick, and the host has just shown you which of them is empty. So switching wins every time your first pick was wrong.",
    simulate: true
  }
];
