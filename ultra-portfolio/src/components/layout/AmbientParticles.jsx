import React from "react";

const particles = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  left: `${(index * 41 + 7) % 94}%`,
  top: `${(index * 59 + 11) % 92}%`,
  size: index % 3 === 0 ? 5 : 3,
  delay: `${(index % 5) * 1.1}s`,
  duration: `${11 + (index % 4) * 3}s`,
  tone: index % 3 === 0 ? "cobalt" : index % 3 === 1 ? "emerald" : "ink",
}));

const AmbientParticles = () => (
  <div className="ambient-particles" aria-hidden="true">
    {particles.map((p) => (
      <span
        key={p.id}
        className={`particle-${p.tone}`}
        style={{
          left: p.left,
          top: p.top,
          width: `${p.size}px`,
          height: `${p.size}px`,
          "--delay": p.delay,
          "--duration": p.duration,
        }}
      />
    ))}
  </div>
);

export default AmbientParticles;
