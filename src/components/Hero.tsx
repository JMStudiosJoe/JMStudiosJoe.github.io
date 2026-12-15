import { profile } from "../data/profile";
import portrait from "../assets/portraitPicture.PNG";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow">
            {profile.title} · {profile.location}
          </p>
          <h1 className="headline">{profile.tagline}</h1>
          <p className="headline-sub">{profile.summary}</p>
          <div className="hero-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              {profile.email}
            </a>
            <a
              href={profile.github.url}
              className="btn btn-ghost"
              target="_blank"
              rel="noreferrer"
            >
              {profile.github.label}
            </a>
            <a
              href={profile.linkedin.url}
              className="btn btn-ghost"
              target="_blank"
              rel="noreferrer"
            >
              {profile.linkedin.label}
            </a>
          </div>
        </div>
        <figure className="hero-portrait">
          <img src={portrait} alt="Joseph Richardson" />
        </figure>
      </div>
    </section>
  );
}
