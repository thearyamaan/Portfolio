import { Suspense } from "react";
import clusters from "@/public/data/clusters.json";
import forecast from "@/public/data/forecast.json";
import { PaperHead, References } from "@/components/PaperParts";
import Contact from "@/components/sections/Contact";
import Failure from "@/components/sections/Failure";
import Forecasting from "@/components/sections/Forecasting";
import Governance from "@/components/sections/Governance";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import Writing from "@/components/sections/Writing";
import Site from "@/components/Site";
import StatusStrip from "@/components/StatusStrip";
import TopBar from "@/components/TopBar";

// The figures fetch the full forecast.json themselves. The page itself only needs these.
const { summary_2022: summary, miss_2017: sentence, backtest_2017_up: up2017 } = forecast;
const miss = { sentence, seats: up2017.seats, party: up2017.parties["BJP+"] };

// How many steps each cluster holds, and how many of them are GSM8K word problems.
const mix = [1, 2, 3, 4].map((c) => {
  const own = clusters.filter((p) => p.cluster === c);
  return { cluster: c, steps: own.length, gsm8k: own.filter((p) => p.dataset === "gsm8k").length };
});

// Each section is its own Suspense boundary so the browser can wake the page up in small pieces
// instead of one long block.
export default function Page() {
  return (
    <Site>
      <a className="skip" href="#forecasting">Skip to the research</a>
      <StatusStrip />
      <TopBar />
      <main>
        <PaperHead summary={summary} />
        <Hero />
        <Suspense><Forecasting summary={summary} miss={miss} /></Suspense>
        <Suspense><Failure mix={mix} /></Suspense>
        <Suspense><Governance /></Suspense>
        <Suspense><Work /></Suspense>
        <Suspense><Writing /></Suspense>
        <Suspense><Contact /></Suspense>
        <Suspense><References /></Suspense>
      </main>
    </Site>
  );
}
