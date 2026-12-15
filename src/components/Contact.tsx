import { useState, type FormEvent } from "react";
import { profile } from "../data/profile";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Please enter your name";
    if (!email.trim()) errs.email = "Please enter your email";
    else if (!EMAIL_RE.test(email.trim()))
      errs.email = "Please enter a valid email";
    if (!message.trim()) errs.message = "Please write a message";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const subject = `Portfolio inquiry from ${name.trim()}`;
    const body = `${message.trim()}\n\nReply to: ${email.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="section">
      <div className="container contact-inner">
        <div className="contact-info">
          <h2 className="section-title">Contact</h2>
          <p className="section-sub">
            Open to full-stack and AI/ML roles, and freelance projects.
          </p>
          <div className="contact-lines">
            <div className="contact-line">
              <span className="contact-label">Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="contact-line">
              <span className="contact-label">Phone</span>
              <a href={`tel:${profile.phone.replace(/\D/g, "")}`}>
                {profile.phone}
              </a>
            </div>
            <div className="contact-line">
              <span className="contact-label">Location</span>
              <span>{profile.location}</span>
            </div>
          </div>
        </div>

        {sent ? (
          <div className="contact-card">
            <h3>Your email app should be open</h3>
            <p>
              If it didn't, email me directly at{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setSent(false);
                setName("");
                setEmail("");
                setMessage("");
              }}
            >
              Send another
            </button>
          </div>
        ) : (
          <form className="contact-card" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>
            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>
            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or role"
              />
              {errors.message && <p className="field-error">{errors.message}</p>}
            </div>
            <button type="submit" className="btn btn-primary">
              Send message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
