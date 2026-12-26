import clusters from "@/public/data/clusters.json";
import forecast from "@/public/data/forecast.json";
import steps from "@/public/data/steps.json";
import BrierCalculator from "@/components/home/BrierCalculator";
import Builds from "@/components/home/Builds";
import Closing from "@/components/home/Closing";
import Credits from "@/components/home/Credits";
import KeepingScore from "@/components/home/KeepingScore";
import Numbers from "@/components/home/Numbers";
import OffDuty from "@/components/home/OffDuty";
import Opening from "@/components/home/Opening";
import Research from "@/components/home/Research";
import Roles from "@/components/home/Roles";
import SpotTheMistake from "@/components/home/SpotTheMistake";
import Ticker from "@/components/home/Ticker";
import Words from "@/components/home/Words";
import Site from "@/components/Site";
import TopBar from "@/components/TopBar";
import { spot } from "@/data/home";
import { titles } from "@/data/titles";
import { latestCommit } from "@/lib/github";
import { latestPosts } from "@/lib/substack";

// The figures fetch the full forecast.json themselves. The page itself only needs these.
const { summary_2022: summary, miss_2017: sentence, backtest_2017_up: up2017 } = forecast;
const miss = { sentence, seats: up2017.seats, party: up2017.parties["BJP+"] };

// How many steps each cluster holds, and how many of them are GSM8K word problems.
const mix = [1, 2, 3, 4].map((c) => {
  const own = clusters.filter((p) => p.cluster === c);
  return { cluster: c, steps: own.length, gsm8k: own.filter((p) => p.dataset === "gsm8k").length };
});

// Titles name the photo they would like. Only files that are really in public/photos/ are used.
// next.config.mjs reads that folder when the site is built.
const folder = JSON.parse(process.env.PHOTOS);
const photos = Object.values(titles).flatMap((t) => [t.photo, t.second?.[0]]).filter((f) => folder.includes(f));

// The step to try on the page, with its maths marks turned into plain text
const step = steps.find((s) => s.id === spot.step).step.replace(/\\[[\]]/g, "").replace(/\\\$/g, "$").replace(/ - /g, " \u2212 ").replace(/\s+/g, " ").trim();

// Pages are rebuilt at most once an hour, so new posts and "New" labels stay up to date
export const revalidate = 3600;

export default async function Page() {
  const [commit, posts] = await Promise.all([latestCommit(), latestPosts()]);
  return (
    <Site paperData={{ summary, miss, mix }} photos={photos}>
      <TopBar />
      <main id="top">
        <Opening />
        <Ticker posts={posts} />
        <div className="page">
          <Numbers />
          <Research><SpotTheMistake step={step} /></Research>
          <KeepingScore><BrierCalculator /></KeepingScore>
          <Builds />
          <Roles />
          <Words posts={posts} />
          <OffDuty />
          <Credits commit={commit} />
        </div>
      </main>
      <Closing />
    </Site>
  );
}
