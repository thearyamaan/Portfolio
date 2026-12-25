// Interpretive Structural Modelling, worked out from the raw votes.

/** need = how many experts must agree before "A drives B" counts */
export function solve({ factors, votes }, need) {
  const codes = factors.map((f) => f.code), n = codes.length, at = Object.fromEntries(codes.map((c, i) => [c, i]));
  const direct = codes.map((_, i) => codes.map((_, j) => i === j));
  for (const v of votes) {
    if (v.forward >= need) direct[at[v.from]][at[v.to]] = true;
    if (v.reverse >= need) direct[at[v.to]][at[v.from]] = true;
  }
  // Transitive closure: if A drives B and B drives C, then A drives C
  const reach = direct.map((row) => [...row]);
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) if (reach[i][k]) for (let j = 0; j < n; j++) if (reach[k][j]) reach[i][j] = true;

  // Level partitioning: take off, layer by layer, the factors that drive nothing further
  const levels = [];
  let left = codes.map((_, i) => i);
  while (left.length) {
    const layer = left.filter((i) => left.every((j) => !reach[i][j] || reach[j][i]));
    levels.push(layer);
    left = left.filter((i) => !layer.includes(i));
  }

  // Factors that drive each other form one group
  const group = codes.map((_, i) => codes.findIndex((_, j) => reach[i][j] && reach[j][i]));
  const groups = [...new Set(group)].map((g) => codes.map((_, i) => i).filter((i) => group[i] === g));
  const over = (a, b) => a !== b && reach[a[0]][b[0]];
  // Only draw a link when no other group sits in between
  const links = groups.flatMap((a) => groups.filter((b) => over(a, b) && !groups.some((c) => c !== a && c !== b && over(a, c) && over(c, b))).map((b) => [a, b]));

  const count = (m) => m.flat().filter(Boolean).length - n;
  return {
    codes, levels, groups, links,
    driving: reach.map((row) => row.filter(Boolean).length),
    dependence: codes.map((_, j) => reach.filter((row) => row[j]).length),
    directLinks: count(direct), addedLinks: count(reach) - count(direct),
    signature: levels.map((l) => [...l].sort().join()).join("|"),
  };
}

export function quadrant(driving, dependence, middle = 3.5) {
  return driving > middle ? (dependence > middle ? "Linkage" : "Independent") : dependence > middle ? "Dependent" : "Autonomous";
}
