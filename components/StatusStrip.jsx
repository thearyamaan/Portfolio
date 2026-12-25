import status from "@/public/data/status.json";

// Edit public/data/status.json to change what you are studying. The commit comes from GitHub
// when the site is built and is checked again once a day.
const USER = "thearyamaan";
const DAY = 86400;

async function github(path) {
  const r = await fetch(`https://api.github.com${path}`, { next: { revalidate: DAY }, headers: { Accept: "application/vnd.github+json" }, signal: AbortSignal.timeout(6000) });
  if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
  return r.json();
}

async function latestCommit() {
  try {
    const repos = await github(`/users/${USER}/repos?sort=pushed&per_page=10`);
    const repo = repos.find((r) => !r.fork);
    const [c] = await github(`/repos/${repo.full_name}/commits?per_page=1`);
    return {
      repo: repo.name, url: c.html_url, message: c.commit.message.split("\n")[0], when: c.commit.committer.date,
      day: new Date(c.commit.committer.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }),
    };
  } catch {
    return null; // GitHub is down or busy: the strip simply leaves the commit out
  }
}

export default async function StatusStrip() {
  const commit = await latestCommit();
  return (
    <div className="strip">
      <div className="wrap">
        <span>Studying <b>{status.studying}</b></span>
        <span><b>{status.semester}</b></span>
        {commit && (
          <span className="strip-commit">
            Latest commit <a href={commit.url} title={commit.message}>{commit.repo}</a>{" "}
            <time dateTime={commit.when}>{commit.day}</time>
          </span>
        )}
      </div>
    </div>
  );
}
