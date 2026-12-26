
import david from '../../assets/cyberpunk/david.png';

export function Billboard() {
  return (
    <svg
      className="billboard-layer"
      viewBox="0 0 1672 941"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <foreignObject
        x="0"
        y="0"
        width="1672"
        height="941"
      >
        <div className="billboard-screen">
          <img
            className="billboard-portrait"
            src={david}
            alt=""
            draggable={false}
          />

          <div className="billboard-gradient" />
          <div className="billboard-scanlines" />

          <div className="billboard-header">
            NIGHT CITY // NC-2076
          </div>

          <div className="billboard-content">
            <span className="billboard-status">
              ● EDGERUNNER
            </span>

            <h2>
              DAVID
              <br />
              <strong>MARTÍNEZ_</strong>
            </h2>

            <p>NIGHT CITY LEGEND</p>

            <div className="billboard-line" />

            <span className="billboard-tribute">
              REMEMBER HIS NAME.
            </span>

            <div className="billboard-decoration">
              <div className="billboard-barcode" />
              <div className="billboard-hazard" />
            </div>
          </div>
        </div>
      </foreignObject>
    </svg>
  );
}
