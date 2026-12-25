import { governance } from "@/data/profile";
import { cite } from "@/data/sources";
import Claim from "../Claim";
import LiveFigure from "../figures/LiveFigure";
import { Figure, Note, Row, Section } from "../parts";

export default function Governance() {
  const { votes, experts, factors } = governance;
  return (
    <Section
      id="governance" n={3} title="Governance"
      claim={
        <>
          I surveyed experts on what drives deepfake governance in India. Legal framework strength is the sole root driver.
        </>
      }
    >
      <Row
        notes={
          <Note title="Reading the votes">
            <p>
              For each pair, every expert could say the first factor drives the second, the reverse, both, or neither. A vote for both
              counts in each direction.
            </p>
          </Note>
        }
      >
        <p>
          With Prof. Ravi Shankar at the Department of Management Studies, IIT Delhi, I asked{" "}
          <Claim source="votes">{experts}</Claim> experts about every pair of {factors.length} factors, <Claim source="votes">{votes.length}</Claim>{" "}
          pairs in all. Interpretive Structural Modelling (ISM) turns the votes into levels, from drivers at the bottom to outcomes at
          the top. MICMAC then plots how much each factor drives the others and how much it depends on them.
        </p>
        <p>
          Everything rests on one choice: how many experts must agree before a link counts. Drag that number and the hierarchy
          rebuilds itself from the votes.
        </p>
      </Row>

      <Row wide>
        <Figure n={7} caption="Left: the ISM hierarchy, with drivers at the bottom. Right: the MICMAC plot. Both are worked out in your browser from the experts’ votes each time the rule changes.">
          <LiveFigure name="consensus" minHeight={680} describe="A slider for the share of experts who must agree, a hierarchy of six factors, and a plot of driving power against dependence." />
        </Figure>
        <details className="data">
          <summary>All {votes.length} pairs of votes</summary>
          <div className="scroll-x">
            <table className="plain" title={cite("votes")}>
              <thead><tr><th scope="col">Pair</th><th scope="col" className="num">First drives second</th><th scope="col" className="num">Second drives first</th></tr></thead>
              <tbody>
                {votes.map((v) => (
                  <tr key={v.from + v.to}><th scope="row">{v.from}, {v.to}</th><td className="num">{v.forward} of {experts}</td><td className="num">{v.reverse} of {experts}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </Row>

      <Row
        notes={
          <Note title="Status">
            <p>Working paper, not yet presented or published.</p>
          </Note>
        }
      >
        <h3>How far the finding stretches</h3>
        <p>
          The three levels are the same at <Claim source="votes">7 of 11</Claim> experts (64%) and at{" "}
          <Claim source="votes">8 of 11</Claim> (73%), the rule I use. At 7, though, the four outcome factors, workforce training
          included, all move to the Linkage quadrant.
        </p>
        <p>
          At 6 everything collapses into one level, and at 9 and 10 the levels change. At 11 the same levels come back, but only{" "}
          <Claim source="votes">2</Claim> direct links are left by then, so that match says little.
        </p>
      </Row>
    </Section>
  );
}
