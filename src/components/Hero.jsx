import detective from "../assets/holmes-detective.jpg";
import Button from "./Button.jsx";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow mono">AUTONOMOUS RESEARCH AGENT</p>

          <h1 className="hero__title" id="hero-title">
            Research deeper.
            <br />
            Find the truth.
          </h1>

          <p className="hero__lede">
            An autonomous research agent that investigates questions, explores
            sources, and builds evidence-backed reports.
          </p>

          <div className="hero__cta">
            <Button href="#preview" variant="primary">
              Explore Holmes <span aria-hidden="true">→</span>
            </Button>
            <Button href="#how" variant="ghost">
              How it works
            </Button>
          </div>
        </div>

        <figure className="hero__figure">
          <img
            className="hero__image"
            src={detective}
            alt="Ink-and-wash illustration of a Victorian detective in a top hat crouching with a magnifying glass"
            width="609"
            height="588"
          />
          <figcaption className="hero__caption mono">
            <span className="hero__caption-lead">Case file no. 001</span>
            <br />
            Subject: an open question
            <br />
            Status: under investigation
          </figcaption>
          <span className="hero__floor" aria-hidden="true" />
        </figure>
      </div>
    </section>
  );
}
