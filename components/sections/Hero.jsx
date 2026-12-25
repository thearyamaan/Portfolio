import { contact, identity } from "@/data/profile";
import Claim from "../Claim";
import LiveFigure from "../figures/LiveFigure";
import { Figure } from "../parts";
import ResumeButton from "../ResumeButton";

export default function Hero() {
  return (
    <section className="hero wrap" id="top" aria-label="Introduction">
      <div className="row">
        <h1>{identity.name}</h1>
        <div className="hero-lede">
          <p>
            I forecast elections, then check how wrong I was. Each ball below is one of <Claim source="sims">4,000</Claim> simulated
            2027 elections from my model, and it lands on the number of seats an alliance wins.
          </p>
          <p className="hero-links">
            <ResumeButton className="link-btn">Download a CV</ResumeButton>
            <a href={`mailto:${contact.email}`}>Email</a>
            <a href={contact.github}>GitHub</a>
            <a href={contact.linkedin}>LinkedIn</a>
          </p>
        </div>
        <div className="hero-side">
          <p>
            I&rsquo;m in my second year of computer science at Manipal Institute of Technology Bengaluru. I also study how language
            models get maths wrong, and which factor drives deepfake governance in India.
          </p>
        </div>
      </div>
      <div className="row hero-figure">
        <div className="col-full">
          <Figure
            n={1}
            caption="Simulated 2027 elections, one ball each. Solid balls are majorities. The pegs are only for show, but every landing spot is a real result from the model, so the pile is the forecast."
          >
            <LiveFigure name="galton" minHeight={560}
              describe="Balls fall through pegs and pile up by number of seats won." />
          </Figure>
        </div>
      </div>
    </section>
  );
}
