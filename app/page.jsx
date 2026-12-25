import clusters from "@/public/data/clusters.json";
import forecast from "@/public/data/forecast.json";
import Site from "@/components/Site";
import TopBar from "@/components/TopBar";

// The figures fetch the full forecast.json themselves. The page itself only needs these.
const { summary_2022: summary, miss_2017: sentence, backtest_2017_up: up2017 } = forecast;
const miss = { sentence, seats: up2017.seats, party: up2017.parties["BJP+"] };

// How many steps each cluster holds, and how many of them are GSM8K word problems.
const mix = [1, 2, 3, 4].map((c) => {
  const own = clusters.filter((p) => p.cluster === c);
  return { cluster: c, steps: own.length, gsm8k: own.filter((p) => p.dataset === "gsm8k").length };
});

export default function Page() {
  return (
    <Site paperData={{ summary, miss, mix }}>
      <TopBar />
      <main id="top" style={{ padding: "120px var(--edge)" }}>
        <h1 style={{ font: "900 clamp(2.6rem, 10vw, 9rem)/0.86 var(--display)", letterSpacing: "-0.06em" }}>Aryamaan Upadhyay</h1>
      </main>
    </Site>
  );
}
