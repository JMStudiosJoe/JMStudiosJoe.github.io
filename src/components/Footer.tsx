import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-inner">
        <h2>Let's build something.</h2>
        <p>
          Available for contract and full-time engineering work, remote or
          San Jose, CA.
        </p>
        <div className="footer-contact">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone.replace(/\D/g, "")}`}>{profile.phone}</a>
          <a href={profile.github.url} target="_blank" rel="noreferrer">
            {profile.github.label}
          </a>
          <a href={profile.linkedin.url} target="_blank" rel="noreferrer">
            {profile.linkedin.label}
          </a>
        </div>
        <p className="footer-note">
          © {new Date().getFullYear()} {profile.name}. Built with React +
          Vite, deployed on GitHub Pages.
        </p>
      </div>
    </footer>
  );
}
