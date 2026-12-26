
import '../../styles/rain.css';

export function Rain() {
  return (
    <div className="rain-container" aria-hidden="true">
      {Array.from({ length: 90 }, (_, i) => (
        <span
          key={i}
          className="rain-drop"
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${-(i % 20) * 0.15}s`,
            animationDuration: `${0.6 + (i % 7) * 0.1}s`,
            opacity: 0.1 + (i % 5) * 0.08,
          }}
        />
      ))}
    </div>
  );
}

