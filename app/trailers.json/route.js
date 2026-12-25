import clusters from "@/public/data/clusters.json";
import forecast from "@/public/data/forecast.json";
import { errorTypes } from "@/data/profile";

// What the billboard trailers need from the two big data files, and nothing else. Built once with
// the site, so it can never drift from public/data/.
export const dynamic = "force-static";

export function GET() {
  const labels = errorTypes.map((t) => t.id);
  return Response.json({
    simulations: forecast.simulations,
    states: forecast.states.map((s) => ({
      name: s.name, seats: s.seats, majority: s.majority, party: s.government,
      chance: s.forecast_2027[s.government].p_win, histogram: s.histogram[s.government],
    })),
    points: clusters.map((p) => [p.x, p.y, p.cluster, p.dataset === "gsm8k" ? 1 : 2, p.label ? labels.indexOf(p.label) + 1 : 0]),
  });
}
