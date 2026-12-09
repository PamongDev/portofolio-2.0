import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section id="work" className="placeholder-section">
          <div className="container">
            <p className="section-eyebrow">
              02 / SELECTED WORKS
            </p>

            <h2>
              Things I've built<span>.</span>
            </h2>

            <p>
              A collection of projects and experiments.
              Coming next.
            </p>
          </div>
        </section>

        <section id="contact" className="placeholder-section">
          <div className="container">
            <p className="section-eyebrow">
              LET'S CONNECT
            </p>

            <h2>
              Let's build something<span>.</span>
            </h2>
          </div>
        </section>
      </main>
    </>
  );
}