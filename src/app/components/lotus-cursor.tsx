import { useEffect, useState, useRef } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  createdAt: number;
  opacity: number;
  size: number;
  driftX: number;
  driftY: number;
  rotation: number;
  twinkleSpeed: number;
}

export function LotusCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleIdRef = useRef(0);
  const lastUpdateRef = useRef(0);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      const now = Date.now();
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if hovering over clickable elements
      const target = e.target as HTMLElement;
      const isClickable =
        target.closest(
          'a, button, [role="button"], input, textarea, select',
        ) !== null;
      setIsPointer(isClickable);

      // Create particle trail - optimized for performance
      if (now - lastUpdateRef.current > 25) {
        // Reduced particle count for better performance
        const particleCount = 3;

        for (let i = 0; i < particleCount; i++) {
          const newParticle: Particle = {
            id: particleIdRef.current++,
            x: e.clientX + (Math.random() - 0.5) * 4,
            y: e.clientY + (Math.random() - 0.5) * 4,
            createdAt: now,
            opacity: 1,
            size: Math.random() * 1 + 1,
            driftX: (Math.random() - 0.5) * 0.1,
            driftY: (Math.random() - 0.5) * 0.1 - 0.1,
            rotation: Math.random() * 360,
            twinkleSpeed: Math.random() * 0.01 + 0.008,
          };

          setParticles((prev) => [...prev, newParticle]);
        }

        lastUpdateRef.current = now;
      }
    };

    window.addEventListener("mousemove", updateCursor);

    return () => {
      window.removeEventListener("mousemove", updateCursor);
    };
  }, []);

  // Animate and remove old particles
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setParticles(
        (prev) =>
          prev
            .map((particle) => {
              const age = now - particle.createdAt;
              const lifetime = 3000; // Reduced lifetime for better performance
              const progress = age / lifetime;
              
              // Stay bright for longer (60% of lifetime), then fade quickly
              let baseOpacity;
              if (progress < 0.6) {
                baseOpacity = 1;
              } else {
                const fadeProgress = (progress - 0.6) / 0.4;
                baseOpacity = Math.max(0, 1 - Math.pow(fadeProgress, 1.5));
              }
              
              // Gentle twinkle effect
              const twinkle =
                Math.sin(age * particle.twinkleSpeed) * 0.15 +
                0.85;
              const opacity = baseOpacity * twinkle;

              // Apply very slow, graceful drift
              const driftAmount = age * 0.006;
              const x =
                particle.x + particle.driftX * driftAmount;
              const y =
                particle.y + particle.driftY * driftAmount;

              // Gentle rotation animation
              const rotation = particle.rotation + age * 0.01;

              return { ...particle, opacity, x, y, rotation };
            })
            .filter((particle) => particle.opacity > 0.01),
      );
    }, 32); // Reduced to ~30fps for better performance

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <style>{`
        * {
          cursor: none !important;
        }
        
        a, button, [role="button"], input, textarea, select {
          cursor: none !important;
        }
        
        @keyframes shimmer {
          0%, 100% { 
            opacity: 0.8;
          }
          50% { 
            opacity: 1;
          }
        }
        
        @keyframes sparkle {
          0%, 100% {
            opacity: 0.9;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>

      {/* Particle trail */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="fixed pointer-events-none z-[9999]"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            transform: `translate(-50%, -50%) rotate(${particle.rotation}deg)`,
            transition:
              "opacity 0.5s ease-out, transform 0.3s ease-out",
          }}
        >
          {/* Star shape using multiple overlapping elements */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: `radial-gradient(circle, 
                rgba(255, 215, 0, ${particle.opacity * 0.9}) 0%, 
                rgba(255, 200, 87, ${particle.opacity * 0.7}) 30%,
                rgba(212, 165, 116, ${particle.opacity * 0.5}) 60%, 
                rgba(212, 165, 116, 0) 100%)`,
              boxShadow: `
                0 0 ${particle.size * 2}px rgba(255, 215, 0, ${particle.opacity * 0.6}),
                0 0 ${particle.size * 4}px rgba(212, 165, 116, ${particle.opacity * 0.4}),
                0 0 ${particle.size * 6}px rgba(212, 165, 116, ${particle.opacity * 0.2})`,
            }}
          />
          {/* Cross sparkle effect */}
          <div
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              width: `${particle.size * 3}px`,
              height: "1px",
              background: `linear-gradient(90deg, 
                transparent 0%, 
                rgba(255, 215, 0, ${particle.opacity * 0.9}) 50%, 
                transparent 100%)`,
              transform: "translate(-50%, -50%)",
              boxShadow: `0 0 ${particle.size}px rgba(255, 215, 0, ${particle.opacity * 0.5})`,
            }}
          />
          <div
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              width: "1px",
              height: `${particle.size * 3}px`,
              background: `linear-gradient(180deg, 
                transparent 0%, 
                rgba(255, 215, 0, ${particle.opacity * 0.9}) 50%, 
                transparent 100%)`,
              transform: "translate(-50%, -50%)",
              boxShadow: `0 0 ${particle.size}px rgba(255, 215, 0, ${particle.opacity * 0.5})`,
            }}
          />
          {/* Diagonal sparkle lines for more glitter */}
          <div
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              width: `${particle.size * 2}px`,
              height: "1px",
              background: `linear-gradient(90deg, 
                transparent 0%, 
                rgba(255, 230, 150, ${particle.opacity * 0.6}) 50%, 
                transparent 100%)`,
              transform: "translate(-50%, -50%) rotate(45deg)",
            }}
          />
          <div
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              width: `${particle.size * 2}px`,
              height: "1px",
              background: `linear-gradient(90deg, 
                transparent 0%, 
                rgba(255, 230, 150, ${particle.opacity * 0.6}) 50%, 
                transparent 100%)`,
              transform: "translate(-50%, -50%) rotate(-45deg)",
            }}
          />
        </div>
      ))}

      {/* Main cursor */}
      <div
        className="fixed pointer-events-none z-[10000] transition-opacity duration-300"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          opacity: position.x === 0 && position.y === 0 ? 0 : 1,
        }}
      >
        {/* Multiple gold dust particles as cursor */}
        {[...Array(5)].map((_, i) => {
          // Random clustered positions instead of circular
          const offsetX =
            (Math.random() - 0.5) * (isPointer ? 6 : 4);
          const offsetY =
            (Math.random() - 0.5) * (isPointer ? 6 : 4);
          const size = 3 + Math.random() * 2;
          const delay = i * 0.2;

          return (
            <div
              key={i}
              className="absolute rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${offsetX}px`,
                top: `${offsetY}px`,
                transform: "translate(-50%, -50%)",
                background: `radial-gradient(circle, 
                  rgba(255, 250, 252, 0.95) 0%, 
                  rgba(250, 218, 221, 0.85) 30%,
                  rgba(230, 189, 175, 0.6) 60%,
                  rgba(212, 165, 116, 0.3) 85%,
                  rgba(212, 165, 116, 0) 100%)`,
                boxShadow: `0 0 ${size * 2}px rgba(250, 218, 221, 0.5),
                            0 0 ${size * 3}px rgba(228, 180, 160, 0.3),
                            0 0 ${size * 4}px rgba(212, 165, 116, 0.2)`,
                animation: `shimmer 2s ease-in-out infinite ${delay}s`,
              }}
            />
          );
        })}

        {/* Center dust particle */}
        <div
          className="absolute rounded-full transition-all duration-300 ease-out"
          style={{
            width: isPointer ? "5px" : "4px",
            height: isPointer ? "5px" : "4px",
            left: "0",
            top: "0",
            transform: "translate(-50%, -50%)",
            background: `radial-gradient(circle, 
              rgba(255, 255, 255, 0.95) 0%, 
              rgba(255, 245, 250, 0.9) 20%,
              rgba(250, 218, 221, 0.85) 50%,
              rgba(228, 180, 160, 0.6) 75%,
              rgba(212, 165, 116, 0.3) 100%)`,
            boxShadow: `0 0 6px rgba(250, 218, 221, 0.7),
                        0 0 10px rgba(228, 180, 160, 0.4),
                        0 0 14px rgba(212, 165, 116, 0.2)`,
            animation: "sparkle 2.5s ease-in-out infinite",
          }}
        />
      </div>
    </>
  );
}