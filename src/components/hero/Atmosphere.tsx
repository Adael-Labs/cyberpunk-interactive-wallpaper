
export function Atmosphere() {
  const particles = Array.from(
    { length: 24 },
    (_, index) => ({
      id: index,
      left: `${(index * 37) % 100}%`,
      top: `${(index * 23) % 100}%`,
      delay: `${(index % 8) * -1.5}s`,
      duration: `${8 + (index % 6)}s`,
    })
  );

  return (
    <div
      className="hero-atmosphere"
      aria-hidden="true"
    >
      <div className="fog fog-cyan" />
      <div className="fog fog-magenta" />

      {particles.map((particle) => (
        <span
          key={particle.id}
          className="ambient-particle"
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
          }}
        />
      ))}
    </div>
  );
}
