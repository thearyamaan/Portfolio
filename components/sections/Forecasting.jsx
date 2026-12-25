import { modelComparison } from "@/data/profile";
import { curly } from "@/lib/text";
import Claim from "../Claim";
import BrierPlot from "../figures/BrierPlot";
import LiveFigure from "../figures/LiveFigure";
import Miss2017 from "../figures/Miss2017";
import { Figure, Note, Row, Section } from "../parts";

export default function Forecasting({ miss, summary }) {
  // The sentence comes from the data file. Its numbers get their source here.
  const [before, after] = miss.sentence.split(/; it won \d+\.$/);
  const numbers = [`${miss.party.forecast} of ${miss.seats}`, `${miss.party.low80} to ${miss.party.high80}`];
  return (
    <Section
      id="forecasting" n={1} title="Forecasting"
      claim={
        <>
          In a test on the 2022 elections, my model called <Claim source="backtest2022">{summary.seats_right}</Claim> of{" "}
          <Claim source="backtest2022">{summary.seats}</Claim> seats. Repeating the last result calls{" "}
          <Claim source="backtest2022">{summary.baseline_seats_right}</Claim>.
        </>
      }
    >
      <Row
        notes={
          <Note title="How sure it was">
            <p>
              I score each seat with the Brier score: the squared gap between the chances I gave and what happened. Zero is perfect.
              Mine was <Claim source="backtest2022">{summary.brier}</Claim>, against{" "}
              <Claim source="backtest2022">{summary.baseline_brier}</Claim> for the baseline.
            </p>
          </Note>
        }
      >
        <p>
          At the HPC-IBM Research Center, MIT Bengaluru, I forecast <Claim source="seats2027">690</Claim> seats across five 2027 state
          elections: Uttar Pradesh, Punjab, Uttarakhand, Goa and Manipur. The model takes a vote share for each alliance, shifts every
          seat by the same swing, and simulates the election <Claim source="sims">4,000</Claim> times with the sizes of error it made
          in the past.
        </p>
        <p>
          You can move the votes yourself. Each slider takes points from one main side and gives them to the other, and your browser
          runs the elections again.
        </p>
      </Row>

      <Row wide>
        <Figure
          n={2}
          caption="Each line is the range a party’s seats should fall in 80% of the time, and the dot is the expected total. Every state is drawn to the same width, so the thin majority lines nearly match up. Switch to 2022 to see the same model against the real results."
        >
          <LiveFigure name="steer" minHeight={640} describe="Swing sliders for five states, with seat ranges and chances of a majority." />
        </Figure>
      </Row>

      <Row
        notes={
          <>
            <Note title="Where 2022 held up">
              <p>
                <Claim source="backtest2022">{summary.party_totals_in_80}</Claim> party seat totals landed inside the 80% range. Both
                misses were in Manipur.
              </p>
            </Note>
            <Note title="Limits">
              <p>
                For Goa and Manipur the model had no 2027 polls to use, so those two forecasts rest on past results alone.
              </p>
            </Note>
          </>
        }
      >
        <h3>The 2017 test missed</h3>
        <p className="redpen">
          {before.split(new RegExp(`(${numbers.join("|")})`)).map((t, i) => (numbers.includes(t) ? <Claim key={i} source="backtest2017">{t}</Claim> : curly(t)))}; it won <Claim source="backtest2017">{miss.party.actual}</Claim>.{after}
        </p>
        <Figure n={3} className="mt-8" caption="Uttar Pradesh, 2017. BJP alliance seats: what the model expected, its 80% range, and the real result.">
          <Miss2017 seats={miss.seats} party={miss.party} />
        </Figure>
      </Row>

      <Row
        notes={
          <Figure n={4} caption="Brier score on the 2022 seats. Further left is better.">
            <BrierPlot rows={modelComparison} />
          </Figure>
        }
      >
        <h3>The simpler model won</h3>
        <p>
          The inputs are <Claim source="polls">415</Claim> exit polls, <Claim source="factors">242</Claim> factors and{" "}
          <Claim source="models">38</Claim> seat-level features. I gave those features to ridge regression and gradient boosting too.
          They scored <Claim source="models">0.399</Claim> and <Claim source="models">0.410</Claim>, both worse than the simpler
          model&rsquo;s <Claim source="backtest2022">{summary.brier}</Claim>, so I kept the simpler one.
        </p>
        <p>
          The whole project is written up as a <Claim source="report">27-page</Claim> technical report.
        </p>
      </Row>
    </Section>
  );
}
