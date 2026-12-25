import fs from "node:fs";
import path from "node:path";
import clusters from "@/public/data/clusters.json";
import forecast from "@/public/data/forecast.json";
import Billboard from "@/components/home/Billboard";
import Shelves from "@/components/home/Shelves";
import Site from "@/components/Site";
import TopBar from "@/components/TopBar";
import { titles } from "@/data/titles";

// The figures fetch the full forecast.json themselves. The page itself only needs these.
const { summary_2022: summary, miss_2017: sentence, backtest_2017_up: up2017 } = forecast;
const miss = { sentence, seats: up2017.seats, party: up2017.parties["BJP+"] };

// How many steps each cluster holds, and how many of them are GSM8K word problems.
const mix = [1, 2, 3, 4].map((c) => {
  const own = clusters.filter((p) => p.cluster === c);
  return { cluster: c, steps: own.length, gsm8k: own.filter((p) => p.dataset === "gsm8k").length };
});

// Titles name the photo they would like. Only files that are really in public/photos/ are used.
const folder = fs.readdirSync(path.join(process.cwd(), "public/photos"));
const photos = Object.values(titles).map((t) => t.photo).filter((f) => f && folder.includes(f));

export default function Page() {
  return (
    <Site paperData={{ summary, miss, mix }} photos={photos}>
      <TopBar />
      <main id="top">
        <Billboard />
        <Shelves />
      </main>
    </Site>
  );
}
