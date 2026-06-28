import { useEffect, useRef } from 'react';
import './SimpleCube3D.css';

/**
 * Pure CSS 3D Cube Animation
 * This is a fallback/alternative to the Three.js version
 * No external dependencies required!
 */
export default function SimpleCube3D() {
  const sceneRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!sceneRef.current) return;
      
      const x = (e.clientX / window.innerWidth - 0.5) * 50;
      const y = (e.clientY / window.innerHeight - 0.5) * 50;
      
      sceneRef.current.style.transform = `rotateX(${-y}deg) rotateY(${x}deg)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="simple-3d-container">
      <div className="simple-3d-scene" ref={sceneRef}>
        {/* Main Cube */}
        <div className="cube-3d">
          <div className="cube-face front">Spring</div>
          <div className="cube-face back">Boot</div>
          <div className="cube-face right">Java</div>
          <div className="cube-face left">REST</div>
          <div className="cube-face top">API</div>
          <div className="cube-face bottom">MVC</div>
        </div>

        {/* Orbiting Elements */}
        <div className="orbit orbit-1">
          <div className="orbit-element">@</div>
        </div>
        <div className="orbit orbit-2">
          <div className="orbit-element">{ }</div>
        </div>
        <div className="orbit orbit-3">
          <div className="orbit-element">&lt;/&gt;</div>
        </div>

        {/* Floating Particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="particle-3d"
            style={{
              '--delay': `${i * 0.2}s`,
              '--x': `${Math.cos(i * 0.31) * 300}px`,
              '--y': `${Math.sin(i * 0.53) * 300}px`,
              '--z': `${Math.sin(i * 0.42) * 200}px`,
            }}
          />
        ))}
      </div>

      {/* Background Grid */}
      <div className="grid-3d"></div>
    </div>
  );
}
