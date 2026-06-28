import Hero from "../components/Hero";
import { Link } from "react-router-dom";
import {
  Code,
  Brain,
  Rocket,
} from "lucide-react";

function Home() {
  return (
    <>
      <Hero />

      {/* SECTION 1 */}
      <section className="section"
        style={{
          padding: "100px 20px",
          textAlign: "center",
          background:
            "linear-gradient(to bottom, #f8fafc, #ffffff)",
        }}
      >
        <h2
          style={{
            fontSize: "3rem",
            fontWeight: "700",
            color: "#0f172a",
            marginBottom: "20px",
          }}
        >
          Learn by Building Real Projects
        </h2>

        <p
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            color: "#64748b",
            fontSize: "1.1rem",
            lineHeight: "1.8",
            marginBottom: "40px",
          }}
        >
          Master Spring Boot, Spring AI, Agentic AI,
          Full Stack Development, and build
          production-ready applications that prepare
          you for real industry work.
        </p>

        <div
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link to="/courses">
            <button className="primary-btn">
              Browse Courses
            </button>
          </Link>

          <button className="secondary-btn">
            Watch Demo
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section"
        style={{
          padding: "80px 20px",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "30px",
          }}
        >

          <div className="section-title">
  <h2>Why Learn With Us?</h2>
  <p>
    Learn cutting-edge AI and backend
    technologies with practical projects and
    real-world applications.
  </p>
</div>

          {/* CARD 1 */}
          <div className="feature-card">
            <Code size={40} color="#2563eb" />
            <h3>Project Based</h3>
            <p>
              Learn by creating real-world
              applications instead of just watching
              tutorials.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="feature-card">
            <Brain size={40} color="#7c3aed" />
            <h3>AI Focused</h3>
            <p>
              Build intelligent AI agents using
              Spring AI, OpenAI APIs, and Agentic
              workflows.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="feature-card">
            <Rocket size={40} color="#ea580c" />
            <h3>Career Ready</h3>
            <p>
              Gain practical skills that help you
              crack interviews and build your
              developer portfolio.
            </p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="section"
        style={{
          padding: "100px 20px",
          textAlign: "center",
          background:
            "linear-gradient(135deg, #0f172a, #1e293b)",
          color: "white",
        }}
      >
        <h2
          style={{
            fontSize: "2.5rem",
            marginBottom: "20px",
          }}
        >
          Start Your AI Development Journey
        </h2>

        <p
          style={{
            color: "#cbd5e1",
            maxWidth: "650px",
            margin: "0 auto 40px",
            lineHeight: "1.7",
          }}
        >
          Learn modern backend systems, AI
          integration, microservices, and full stack
          engineering with hands-on mentorship.
        </p>

        <Link to="/courses">
          <button className="primary-btn">
            Get Started
          </button>
        </Link>
      </section>
    </>
  );
}

export default Home;