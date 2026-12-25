// My newest public commit. Asked for when the site is built, then once a day.
const USER = "thearyamaan", DAY = 86400;

async function github(path) {
  const r = await fetch(`https://api.github.com${path}`, { next: { revalidate: DAY }, headers: { Accept: "application/vnd.github+json" }, signal: AbortSignal.timeout(6000) });
  if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
  return r.json();
}

export async function latestCommit() {
  try {
    // A push to a side branch also moves a repository to the top of this list, so compare the
    // newest commit on the main branch of the last few instead of trusting the order
    const repos = (await github(`/users/${USER}/repos?sort=pushed&per_page=12`)).filter((r) => !r.fork).slice(0, 5);
    const found = await Promise.allSettled(repos.map(async (r) => ({ repo: r.name, commit: (await github(`/repos/${r.full_name}/commits?per_page=1`))[0] })));
    const newest = found.filter((f) => f.status === "fulfilled" && f.value.commit).map((f) => f.value)
      .sort((a, b) => Date.parse(b.commit.commit.committer.date) - Date.parse(a.commit.commit.committer.date))[0];
    if (!newest) return null;
    const when = newest.commit.commit.committer.date;
    return { repo: newest.repo, url: newest.commit.html_url, when, day: new Date(when).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }) };
  } catch {
    return null; // GitHub is down or busy: the credits simply leave the commit out
  }
}
