import CognitiveOrbit from '../../components/visual/CognitiveOrbit';
import { HERO_CONTENT } from '../../content/siteContent';

export default function Hero() {
  return (
    <section className="hero content-shell" aria-labelledby="hero-title">
      <div className="hero__copy">
        <a className="hero__announcement" href="#nanoai-launch">
          <span className="hero__announcement-tag">New</span>
          NanoAI is out now for Windows
          <span aria-hidden="true">→</span>
        </a>
        <p className="eyebrow">
          <span aria-hidden="true">01</span>
          {HERO_CONTENT.eyebrow}
        </p>
        <h1 id="hero-title">{HERO_CONTENT.headline}</h1>
        <p className="hero__lede">{HERO_CONTENT.description}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#project-inquiry">{HERO_CONTENT.primaryAction}</a>
          <a className="button button--secondary" href="/omega-3/">{HERO_CONTENT.secondaryAction}</a>
        </div>
        <div className="hero__membership">
          <span className="hero__membership-brand">
            <span className="brand__mark" aria-hidden="true"><span /></span>
            <span className="hero__membership-wordmark">Omega AI LLC</span>
          </span>
          <a href="https://www.nvidia.com/en-us/startups/">
            <img
              src="/brand/nvidia-inception-program-badge.svg"
              alt="NVIDIA Inception program member"
              width={500}
              height={216}
              decoding="async"
            />
          </a>
        </div>
        <p className="hero__scope">
          <span>AI research</span>
          <span>Software</span>
          <span>Linux</span>
          <span>Hardware</span>
        </p>
      </div>
      <div className="hero__visual">
        <CognitiveOrbit />
      </div>
    </section>
  );
}
