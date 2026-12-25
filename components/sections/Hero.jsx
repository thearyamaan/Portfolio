import LiveFigure from "../figures/LiveFigure";
import { Figure } from "../parts";

export default function Hero() {
  return (
    <section className="wrap" aria-label="Simulated elections">
      <Figure
        n={1}
        caption="Simulated 2027 elections, one ball each. Solid balls are majorities. The pegs are only for show, but every landing spot is a real result from the model, so the pile is the forecast."
      >
        <LiveFigure name="galton" minHeight={560} describe="Balls fall through pegs and pile up by number of seats won." />
      </Figure>
    </section>
  );
}
