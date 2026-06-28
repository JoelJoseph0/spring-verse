import { useState, Suspense, lazy } from "react";
import { useUser } from "../../features/auth/context/UserContext";
import { useNavigate } from "react-router-dom";
import "./Login.css";

// Lazy load 3D scene for better performance
const Login3D = lazy(() => import('../../components/Login3D'));

export default function Login() {
  const { login } = useUser();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e?.preventDefault();
    if (!username.trim()) return;

    try {
      setLoading(true);
      await login(username, username);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="login-page-enhanced">
      {/* Animated Background */}
      <div className="login-background">
        <div className="login-gradient orb-1"></div>
        <div className="login-gradient orb-2"></div>
        <div className="login-gradient orb-3"></div>
        <div className="grid-overlay"></div>
      </div>

      {/* 3D Background */}
      <Suspense fallback={null}>
        <Login3D />
      </Suspense>

      <div className="login-container-enhanced">
        {/* Left Side - Branding */}
        <div className="login-left">
          <div className="branding-content">
            <div className="brand-logo">
              <div className="logo-circle">
                <span className="logo-leaf">🌿</span>
                <div className="logo-pulse"></div>
              </div>
              <h1>SpringVerse</h1>
            </div>

            <div className="branding-text">
              <h2>Master Spring Boot.<br />Build Real AI Systems.</h2>
              <p>Join thousands of developers learning backend development through interactive, gamified courses.</p>
            </div>

            <div className="feature-list">
              <div className="feature-item">
                <span className="feature-icon">⚡</span>
                <div>
                  <strong>Learn by Doing</strong>
                  <p>Hands-on coding challenges</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🤖</span>
                <div>
                  <strong>AI-Powered Help</strong>
                  <p>24/7 intelligent tutoring</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🏆</span>
                <div>
                  <strong>Gamified Learning</strong>
                  <p>XP, levels, and achievements</p>
                </div>
              </div>
            </div>

            
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-right">
          <div className="login-card">
            <div className="card-header">
              <h2>Welcome Back 👋</h2>
              <p>Enter your credentials to continue your learning journey</p>
            </div>

            <form onSubmit={handleLogin} className="login-form">
              <div className="input-group">
                <label className="input-label">Username</label>
                <div className="input-wrapper">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="input-icon">
                    <path d="M10 10a4 4 0 100-8 4 4 0 000 8zM3 18a7 7 0 0114 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <input
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="input"
                    disabled={loading}
                    autoFocus
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg login-button"
                disabled={loading || !username.trim()}
              >
                {loading ? (
                  <>
                    <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div>
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Continue</span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>
            </form>

           

         

            
          </div>

        </div>
      </div>
    </div>
  );
}