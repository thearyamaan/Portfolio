import clusters from "@/public/data/clusters.json";
import forecast from "@/public/data/forecast.json";
import Billboard from "@/components/home/Billboard";
import Credits from "@/components/home/Credits";
import Shelves from "@/components/home/Shelves";
import Site from "@/components/Site";
import TopBar from "@/components/TopBar";
import { titles } from "@/data/titles";
import { latestCommit } from "@/lib/github";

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

export default async function Page() {
  const commit = await latestCommit();
  return (
    <Site paperData={{ summary, miss, mix }} photos={photos}>
      <TopBar />
      <main id="top">
        <Billboard />
        <Shelves />
      </main>
      <Credits commit={commit} />
    </Site>
  );
}
