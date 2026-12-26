
import lucy from '../../assets/cyberpunk/lucy.webp';

export function Foreground() {
  return (
    <div className="hero-foreground" aria-hidden="true">
      <img
        className="lucy-character"
        src={lucy}
        alt=""
        draggable={false}
      />
    </div>
  );
}
