import { useNavigate } from "react-router-dom";
import { useEffect, useState, Suspense, lazy } from "react";
import "./Landing.css";

// Lazy load 3D scene for better performance
const Scene3D = lazy(() => import('../../components/Scene3D'));

export default function Landing() {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="landing">
      {/* ANIMATED BACKGROUND */}
      <div className="landing-background">
        <div className="gradient-orb orb-1" style={{ transform: `translate(${mousePosition.x * 0.05}px, ${mousePosition.y * 0.05}px)` }}></div>
        <div className="gradient-orb orb-2" style={{ transform: `translate(${mousePosition.x * -0.03}px, ${mousePosition.y * -0.03}px)` }}></div>
        <div className="gradient-orb orb-3" style={{ transform: `translate(${mousePosition.x * 0.04}px, ${mousePosition.y * -0.04}px)` }}></div>
        <div className="gradient-orb orb-4"></div>
        <div className="grid-overlay"></div>
        <div className="noise-overlay"></div>
      </div>

      {/* NAVBAR */}
      <header className={`landing-nav ${scrollY > 50 ? "scrolled" : ""}`}>
        <div className="nav-container">
          <div className="logo">
            <div className="logo-icon">
              <span className="leaf-icon">🌿</span>
              <div className="logo-glow"></div>
            </div>
            <span className="logo-text">SpringVerse</span>
          </div>

          <nav className="nav-links">
            <button onClick={() => navigate("/courses")} className="nav-link">
              <span>Courses</span>
            </button>
            <button onClick={() => navigate("/ide")} className="nav-link">
              <span>IDE</span>
            </button>
            <button onClick={() => navigate("/login")} className="nav-login">
              <span>Get Started</span>
              <div className="btn-glow"></div>
            </button>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="landing-hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">✨</span>
            <span>The Future of Backend Learning</span>
            <div className="badge-shine"></div>
          </div>

          <h1 className="hero-title">
            <span className="title-line">Build Production-Ready</span>
            <span className="title-line gradient-text">Spring Boot Applications</span>
            <span className="title-accent">with AI-Powered Learning</span>
          </h1>

          <p className="hero-description">
            Master Java, Spring Boot, REST APIs, and Microservices through gamified, 
            project-based learning. Get real-time AI assistance, earn XP, and become 
            job-ready with portfolio-worthy projects.
          </p>

          <div className="hero-actions">
            <button
              className="primary-btn"
              onClick={() => navigate("/login")}
            >
              <span>Start Learning Free</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="btn-shine"></div>
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/ide")}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Try IDE</span>
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Students Learning</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">100+</div>
              <div className="stat-label">Hands-on Projects</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">4.9/5</div>
              <div className="stat-label">Student Rating</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">AI Tutor Support</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="code-card">
            <div className="code-header">
              <div className="window-controls">
                <span className="control red"></span>
                <span className="control yellow"></span>
                <span className="control green"></span>
              </div>
              <div className="file-name">AiController.java</div>
              <div className="code-actions">
                <span className="action-icon">⚙️</span>
              </div>
            </div>

            <div className="code-content">
              <div className="line-numbers">
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <span>4</span>
                <span>5</span>
                <span>6</span>
                <span>7</span>
                <span>8</span>
                <span>9</span>
              </div>
              <pre className="code-text">
{`<span class="annotation">@RestController</span>
<span class="annotation">@RequestMapping</span>(<span class="string">"/api/ai"</span>)
<span class="keyword">public class</span> <span class="class-name">AiController</span> {

  <span class="annotation">@GetMapping</span>(<span class="string">"/learn"</span>)
  <span class="keyword">public</span> String <span class="method">learn</span>() {
    <span class="keyword">return</span> <span class="string">"SpringVerse 🚀"</span>;
  }
}`}
              </pre>
            </div>
          </div>

          <div className="floating-card top-card">
            <div className="floating-icon">⚡</div>
            <div className="floating-text">
              <strong>XP System</strong>
              <span>Level up as you learn</span>
            </div>
          </div>

          <div className="floating-card bottom-card">
            <div className="floating-icon">🤖</div>
            <div className="floating-text">
              <strong>AI Tutor</strong>
              <span>24/7 assistance</span>
            </div>
          </div>

          <div className="floating-card right-card">
            <div className="progress-ring">
              <svg width="60" height="60">
                <circle cx="30" cy="30" r="25" />
                <circle cx="30" cy="30" r="25" className="progress" />
              </svg>
              <span className="progress-text">85%</span>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
    

      {/* 3D INTERACTIVE SECTION */}
      <section className="landing-3d-section">
        <div className="section-heading">
          <span className="section-label">Interactive Experience</span>
          <h2>Explore Spring Boot in 3D</h2>
          <p className="section-description">
            Drag to rotate, scroll to zoom, and click objects to interact with our interactive 3D visualization
          </p>
        </div>

        <div className="scene-3d-container">
          <Suspense fallback={
            <div className="scene-loading">
              <div className="loading-spinner"></div>
              <p>Loading 3D Experience...</p>
            </div>
          }>
            <Scene3D />
          </Suspense>
        </div>

        <div className="interaction-hints">
          <div className="hint-item">
            <span className="hint-icon">🖱️</span>
            <span>Drag to Rotate</span>
          </div>
          <div className="hint-item">
            <span className="hint-icon">🔍</span>
            <span>Scroll to Zoom</span>
          </div>
          <div className="hint-item">
            <span className="hint-icon">👆</span>
            <span>Click Objects</span>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="landing-features">
        <div className="section-heading">
          <span className="section-label">Platform Features</span>
          <h2>Everything You Need to<br />Master Backend Development</h2>
          <p className="section-description">
            A complete learning ecosystem with AI-powered assistance, real projects, and gamification
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card feature-large">
            <div className="feature-visual">
              <div className="code-preview">
                <div className="code-line"><span className="code-keyword">@RestController</span></div>
                <div className="code-line"><span className="code-text">public class</span> <span className="code-class">ApiController</span> {'{'}</div>
                <div className="code-line indent">  <span className="code-keyword">@PostMapping</span>(<span className="code-string">"/api"</span>)</div>
                <div className="code-line indent">  <span className="code-text">public</span> Response handle() {'{ }'}</div>
                <div className="code-line">{'}'}</div>
              </div>
            </div>
            <div className="feature-content">
              <div className="feature-icon-wrapper">
                <div className="feature-icon">💻</div>
                <div className="icon-bg"></div>
              </div>
              <h3>Interactive Code Editor</h3>
              <p>
                Write, test, and debug real Spring Boot code in our browser-based IDE. 
                Get instant feedback and build production-ready applications.
              </p>
              <button className="feature-link" onClick={() => navigate("/ide")}>
                <span>Try it now</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10m0 0l-3-3m3 3l-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="feature-card featured">
            <div className="feature-badge">Most Popular</div>
            <div className="feature-icon-wrapper">
              <div className="feature-icon">🤖</div>
              <div className="icon-bg"></div>
            </div>
            <h3>AI Tutor 24/7</h3>
            <p>
              Get instant answers, code reviews, and personalized explanations. Your AI tutor 
              adapts to your learning pace.
            </p>
            <div className="feature-tags">
              <span className="tag">Code Review</span>
              <span className="tag">Debugging</span>
              <span className="tag">Explanations</span>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <div className="feature-icon">⚡</div>
              <div className="icon-bg"></div>
            </div>
            <h3>Gamified Learning</h3>
            <p>
              Earn XP for every lesson, unlock achievements, and compete on leaderboards. 
              Make learning addictive.
            </p>
            <div className="feature-preview">
              <div className="xp-bar">
                <div className="xp-fill" style={{ width: "75%" }}></div>
              </div>
              <div className="xp-text">Level 12 · 7,500 XP</div>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <div className="feature-icon">🎯</div>
              <div className="icon-bg"></div>
            </div>
            <h3>Real-World Projects</h3>
            <p>
              Build actual applications: REST APIs, microservices, authentication systems, 
              and more. Perfect for your portfolio.
            </p>
            <div className="project-count">
              <span className="count-number">100+</span>
              <span className="count-label">Projects</span>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <div className="feature-icon">📊</div>
              <div className="icon-bg"></div>
            </div>
            <h3>Progress Analytics</h3>
            <p>
              Track your learning journey with detailed insights. See your strengths, 
              weaknesses, and personalized recommendations.
            </p>
            <div className="analytics-mini">
              <div className="mini-chart">
                <div className="chart-bar" style={{ height: "40%" }}></div>
                <div className="chart-bar" style={{ height: "70%" }}></div>
                <div className="chart-bar" style={{ height: "55%" }}></div>
                <div className="chart-bar" style={{ height: "90%" }}></div>
                <div className="chart-bar" style={{ height: "75%" }}></div>
              </div>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <div className="feature-icon">🏆</div>
              <div className="icon-bg"></div>
            </div>
            <h3>Certificates & Badges</h3>
            <p>
              Earn verified certificates and shareable badges. Showcase your skills 
              to employers and on LinkedIn.
            </p>
            <div className="badge-showcase">
              <div className="mini-badge">🥇</div>
              <div className="mini-badge">🥈</div>
              <div className="mini-badge">🥉</div>
              <div className="badge-plus">+15</div>
            </div>
          </div>
        </div>
      </section>

     
      {/* CTA */}
      <section className="landing-cta">
        <div className="cta-background">
          <div className="cta-orb cta-orb-1"></div>
          <div className="cta-orb cta-orb-2"></div>
        </div>
        <div className="cta-content">
          <h2>Ready to Build Your Future?</h2>
          <p>Join 50,000+ developers mastering Spring Boot and getting hired at top companies</p>

          <div className="cta-actions">
            <button onClick={() => navigate("/login")} className="cta-btn primary">
              <span>Start Learning Free</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="cta-shine"></div>
            </button>
            <button onClick={() => navigate("/courses")} className="cta-btn secondary">
              <span>View Pricing</span>
            </button>
          </div>

          <div className="cta-features">
            <div className="cta-feature-item">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 10l2 2 4-4m5.6 2A8 8 0 1111.4 3.6 8 8 0 0118.6 10z" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Free 7-day trial</span>
            </div>
            <div className="cta-feature-item">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 10l2 2 4-4m5.6 2A8 8 0 1111.4 3.6 8 8 0 0118.6 10z" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>No credit card required</span>
            </div>
            <div className="cta-feature-item">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7 10l2 2 4-4m5.6 2A8 8 0 1111.4 3.6 8 8 0 0118.6 10z" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon">
                <span className="leaf-icon">🌿</span>
              </div>
              <span className="logo-text">SpringVerse</span>
            </div>
            <p>Master Spring Boot. Build Real AI Systems.</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-section">
              <h4>Product</h4>
              <a href="#">Features</a>
              <a href="#">Courses</a>
              <a href="#">Pricing</a>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <a href="#">About</a>
              <a href="#">Blog</a>
              <a href="#">Careers</a>
            </div>
            <div className="footer-section">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Contact</a>
              <a href="#">FAQ</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 SpringVerse. All rights reserved.</p>
          <div className="footer-social">
            <a href="#">Twitter</a>
            <a href="#">GitHub</a>
            <a href="#">Discord</a>
          </div>
        </div>
      </footer>
    </div>
  );
}