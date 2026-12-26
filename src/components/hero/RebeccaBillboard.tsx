
import rebecca from '../../assets/cyberpunk/rebecca.png';
import '../../styles/rebecca.css';

export function RebeccaBillboard() {
  return (
    <svg
      className="rebecca-layer"
      viewBox="0 0 1672 941"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath
          id="rebecca-building-mask"
          clipPathUnits="userSpaceOnUse"
        >
          <polygon
            points="
                1356,22
                1527,125
                1573,571
                1567,572
                1567,580
                1533,587
                1530,547
                1526,547
                1527,583
                1501,589
                1501,590
                1447,602
                1450,676
                1404,688
            "
            />
        </clipPath>
      </defs>

      <g clipPath="url(#rebecca-building-mask)">
        <foreignObject
          x="0"
          y="0"
          width="1672"
          height="941"
        >
          <div className="rebecca-screen">
            <img
              className="rebecca-portrait"
              src={rebecca}
              alt=""
              draggable={false}
            />

            <div className="rebecca-gradient" />
            <div className="rebecca-scanlines" />

            <div className="rebecca-header">
              NIGHT CITY // NC-2076
            </div>

            <div className="rebecca-content">
              <span className="rebecca-status">
                ● EDGERUNNER
              </span>

              <h2>REBECCA_</h2>

              <p>NIGHT CITY LEGEND</p>

              <div className="rebecca-line" />

              <span className="rebecca-tribute">
                SMALL GIRL. BIG CHAOS.
              </span>

              <div className="rebecca-decoration">
                <div className="rebecca-barcode" />
                <div className="rebecca-hazard" />
              </div>
            </div>
          </div>
        </foreignObject>
      </g>
    </svg>
  );
}
