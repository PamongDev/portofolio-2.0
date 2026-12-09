import profile from "@/data/profile.json";
import HeroBackground from "@/components/ui/HeroBackground";
import HeroAnimations from "@/components/ui/HeroAnimations";

export default function Hero() {
  return (
  <section id="home" className="hero-section">

    <HeroBackground />
    <HeroAnimations />

    <div className="container hero-grid">

        <div className="hero-content">

          <div className="hero-status">
            <span className="status-dot" />
            {profile.availability}
          </div>

          <p className="hero-eyebrow">
            {profile.eyebrow}
          </p>

          <h1 className="hero-title">
            Building Digital
            <br />
            Experiences<span>.</span>
          </h1>

          <h2 className="hero-name">
            I'm {profile.name}
          </h2>

          <p className="hero-role">
            {profile.role}
            <span> / </span>
            {profile.specialty}
          </p>

          <p className="hero-description">
            {profile.description}
          </p>

          <div className="hero-actions">
            <a
              href={profile.primaryCta.href}
              className="button button-primary"
            >
              {profile.primaryCta.label}
              <span>↗</span>
            </a>

            <a
              href={profile.secondaryCta.href}
              className="button button-secondary"
            >
              {profile.secondaryCta.label}
            </a>
          </div>

          <div className="hero-social">
            <span>BASED IN INDONESIA</span>
            <span className="social-divider" />
            <span>AVAILABLE WORLDWIDE</span>
          </div>

        </div>

        <div className="hero-visual">

          <div className="visual-label">
            <span>PROFILE / 001</span>
            <span>FA—2026</span>
          </div>

          <div className="profile-frame">
            <div className="profile-placeholder">
              <span>FA</span>
            </div>
          </div>

          <div className="floating-card floating-card-top">
            <span className="floating-card-icon">✳</span>
            <div>
              <strong>Full Stack</strong>
              <small>Web Engineering</small>
            </div>
          </div>

          <div className="floating-card floating-card-bottom">
            <span className="floating-card-icon">⌘</span>
            <div>
              <strong>AI / ML</strong>
              <small>Intelligent Systems</small>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}