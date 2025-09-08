import { TrendingUp } from '@mui/icons-material';
import { Box, Button, Chip, Container, Grid, Typography } from '@mui/material';
import React, { useEffect, useRef } from 'react';

interface AuraHeroProps {
    title?: string;
    subtitle?: string;
    ctaText?: string;
    onCtaClick?: () => void;
    className?: string;
}

const AuraHero: React.FC<AuraHeroProps> = ({
    title = "AURA",
    subtitle = "PROJECT",
    ctaText = "Explore the Future",
    onCtaClick,
    className = ""
}) => {
    const particlesRef = useRef<HTMLDivElement>(null);
    const honeycombRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const createRandomParticle = () => {
            if (!particlesRef.current) return;

            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (Math.random() * 4 + 4) + 's';

            particlesRef.current.appendChild(particle);

            setTimeout(() => {
                if (particle.parentNode) {
                    particle.remove();
                }
            }, 8000);
        };

        const interval = setInterval(createRandomParticle, 2000);

        return () => clearInterval(interval);
    }, []);

    const handleHoneycombMouseEnter = () => {
        if (honeycombRef.current) {
            honeycombRef.current.style.animationDuration = '10s';
        }
    };

    const handleHoneycombMouseLeave = () => {
        if (honeycombRef.current) {
            honeycombRef.current.style.animationDuration = '20s';
        }
    };

    return (
        <div className={`hero-container ${className}`}>
            <style jsx>{`
        .hero-container {
          position: relative;
          width: 100vw;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: radial-gradient(circle at center, #1a1a2e 0%, #0a0a0a 100%);
          font-family: 'Arial', sans-serif;
        }

        .grid-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
          opacity: 0.3;
          animation: gridMove 20s linear infinite;
        }

        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }

        .aura-container {
          position: relative;
          z-index: 10;
        }

        .honeycomb-aura {
          position: relative;
          width: 400px;
          height: 400px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .honeycomb {
          width: 300px;
          height: 300px;
          position: relative;
          transform: rotate(0deg);
          animation: rotate 20s linear infinite;
          cursor: pointer;
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .hex {
          position: absolute;
          width: 100px;
          height: 100px;
          border: 2px solid transparent;
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(147, 51, 234, 0.3));
          background-clip: padding-box;
          border-radius: 20px;
          animation: pulse 3s ease-in-out infinite;
        }

        .hex::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: linear-gradient(135deg, #3b82f6, #9333ea);
          border-radius: 20px;
          z-index: -1;
          animation: neonGlow 2s ease-in-out infinite alternate;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.05); opacity: 1; }
        }

        @keyframes neonGlow {
          0% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.5); }
          100% { box-shadow: 0 0 40px rgba(147, 51, 234, 0.8), 0 0 60px rgba(59, 130, 246, 0.4); }
        }

        .hex:nth-child(1) { top: 0; left: 50%; transform: translateX(-50%); animation-delay: 0s; }
        .hex:nth-child(2) { top: 25%; right: 0; animation-delay: 0.5s; }
        .hex:nth-child(3) { bottom: 25%; right: 0; animation-delay: 1s; }
        .hex:nth-child(4) { bottom: 0; left: 50%; transform: translateX(-50%); animation-delay: 1.5s; }
        .hex:nth-child(5) { bottom: 25%; left: 0; animation-delay: 2s; }
        .hex:nth-child(6) { top: 25%; left: 0; animation-delay: 2.5s; }

        .logo {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 20;
          text-align: center;
        }

        .logo h1 {
          font-size: 3.5rem;
          font-weight: 900;
          background: linear-gradient(135deg, #60a5fa, #a78bfa, #60a5fa);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 0 30px rgba(59, 130, 246, 0.5);
          animation: gradientShift 4s ease-in-out infinite;
          letter-spacing: 0.1em;
          margin: 0;
        }

        .logo p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1.1rem;
          margin-top: 10px;
          font-weight: 300;
          letter-spacing: 0.05em;
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .particles {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .particle {
          position: absolute;
          width: 3px;
          height: 3px;
          background: linear-gradient(45deg, #3b82f6, #9333ea);
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10%, 90% { opacity: 1; }
          50% { transform: translateY(-100px) rotate(180deg); }
        }

        .particle:nth-child(1) { top: 80%; left: 10%; animation-delay: 0s; }
        .particle:nth-child(2) { top: 70%; left: 20%; animation-delay: 1s; }
        .particle:nth-child(3) { top: 90%; left: 80%; animation-delay: 2s; }
        .particle:nth-child(4) { top: 60%; left: 90%; animation-delay: 3s; }
        .particle:nth-child(5) { top: 85%; left: 60%; animation-delay: 4s; }
        .particle:nth-child(6) { top: 75%; left: 40%; animation-delay: 5s; }

        .glow-effect {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 600px;
          height: 600px;
          transform: translate(-50%, -50%);
          background: radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(147, 51, 234, 0.05) 50%, transparent 70%);
          border-radius: 50%;
          animation: breathe 4s ease-in-out infinite;
          z-index: 1;
        }

        @keyframes breathe {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.1); }
        }

        .cta-section {
          position: absolute;
          bottom: 100px;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          z-index: 30;
        }

        .cta-button {
          background: linear-gradient(135deg, #3b82f6, #9333ea);
          color: white;
          padding: 15px 40px;
          border: none;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
          text-decoration: none;
          display: inline-block;
        }

        .cta-button:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.4);
          background: linear-gradient(135deg, #2563eb, #7c3aed);
        }

        @media (max-width: 768px) {
          .honeycomb-aura {
            width: 500px;
            height: 500px;
          }
          
          .honeycomb {
            width: 500px;
            height: 250px;
          }
          
          .hex {
            width: 80px;
            height: 80px;
          }
          
          .logo h1 {
            font-size: 2.5rem;
          }
          
          .cta-section {
            bottom: 50px;
          }
        }
      `}</style>

            <div className="grid-background" />
            <div className="glow-effect" />

            <div className="aura-container">
                <div className="honeycomb-aura">
                    <div
                        className="honeycomb"
                        ref={honeycombRef}
                        onMouseEnter={handleHoneycombMouseEnter}
                        onMouseLeave={handleHoneycombMouseLeave}
                    >
                        {Array.from({ length: 6 }, (_, i) => (
                            <div key={i} className="hex" />
                        ))}
                    </div>

                    <div className="logo">
                        <h1>{title}</h1>
                        <p>{subtitle}</p>
                    </div>

                </div>
            </div>

            <div className="particles" ref={particlesRef}>
                {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className="particle" />
                ))}
            </div>

            <div className="cta-section">
                <button className="cta-button" onClick={onCtaClick}>
                    {ctaText}
                </button>
            </div>
        </div>
    );
};

export default AuraHero;
