'use client';

import { useEffect, useRef } from 'react';

const SCENE_WIDTH = 1600;
const SCENE_HEIGHT = 900;

type Knot = readonly [number, number];

const BACK_RIDGE: Knot[] = [
  [0, 556],
  [120, 540],
  [260, 552],
  [400, 524],
  [560, 546],
  [700, 520],
  [860, 544],
  [1010, 518],
  [1170, 542],
  [1320, 522],
  [1460, 544],
  [1600, 530],
];

const FRONT_RIDGE: Knot[] = [
  [0, 632],
  [140, 614],
  [300, 628],
  [470, 606],
  [640, 622],
  [800, 604],
  [960, 616],
  [1050, 606],
  [1110, 607],
  [1300, 607],
  [1370, 616],
  [1450, 606],
  [1600, 620],
];

const SNOW_RIDGE: Knot[] = [
  [0, 700],
  [200, 690],
  [420, 702],
  [640, 686],
  [860, 700],
  [1080, 688],
  [1300, 700],
  [1600, 690],
];

const BAND_RIDGE: Knot[] = [
  [0, 762],
  [140, 742],
  [300, 758],
  [460, 736],
  [620, 754],
  [780, 738],
  [940, 756],
  [1100, 736],
  [1260, 752],
  [1420, 740],
  [1600, 754],
];

const DEEP_RIDGE: Knot[] = [
  [0, 822],
  [180, 804],
  [360, 818],
  [540, 798],
  [720, 816],
  [900, 800],
  [1080, 818],
  [1260, 802],
  [1440, 816],
  [1600, 806],
];

const MOON = { x: 1298, y: 158, r: 58 };

const MOON_ROWS = Array.from({ length: 14 }, (_, i) => {
  const offset = (i - 6.5) / 6.5;
  const half = Math.round(MOON.r * Math.sqrt(Math.max(0, 1 - offset * offset)));
  return { y: MOON.y - MOON.r + i * 9, x: MOON.x - half, width: half * 2, height: 9 };
});

const MOON_SHADE = [
  { x: 1276, y: 138, w: 14, h: 10 },
  { x: 1306, y: 128, w: 10, h: 8 },
  { x: 1288, y: 166, w: 20, h: 9 },
  { x: 1310, y: 180, w: 12, h: 7 },
  { x: 1272, y: 170, w: 8, h: 6 },
];

const STARS = Array.from({ length: 54 }, (_, i) => {
  const x = ((i * 227 + 41) % 1560) + 20;
  const y = ((i * 137 + 23) % 392) + 22;
  return {
    x,
    y,
    size: i % 11 === 0 ? 3 : 2,
    opacity: 0.22 + ((i * 7) % 5) * 0.12,
  };
}).filter((star) => !(star.x > 1200 && star.x < 1396 && star.y > 70 && star.y < 246));

const FAR_TREES = Array.from({ length: 64 }, (_, i) => ({
  x: 6 + i * 25 + ((i * 13) % 11),
  base: 0,
  height: 12 + ((i * 17) % 13),
}));

const NEAR_TREES = Array.from({ length: 46 }, (_, i) => ({
  x: 14 + i * 35 + ((i * 29) % 17),
  base: 0,
  height: 20 + ((i * 23) % 17),
})).filter((tree) => tree.x < 664 || tree.x > 906);

const HOUSES = Array.from({ length: 5 }, (_, i) => ({
  x: 694 + i * 42,
  width: 30 + ((i * 13) % 9),
  height: 22 + ((i * 19) % 11),
}));

const VILLAGE_TREES = [
  { x: 676, height: 26 },
  { x: 730, height: 20 },
  { x: 812, height: 24 },
  { x: 884, height: 30 },
];

const FLAKES = Array.from({ length: 30 }, (_, i) => ({
  left: (i * 43 + (i % 6) * 13) % 100,
  size: 2 + (i % 3) * 2,
  duration: 16 + ((i * 5) % 22),
  delay: -((i * 7) % 24),
  drift: (i % 2 === 0 ? 1 : -1) * (14 + ((i * 23) % 46)),
  opacity: 0.32 + ((i * 3) % 4) * 0.14,
}));

const BULBS = Array.from({ length: 19 }, (_, i) => {
  const t = i / 18;
  return {
    x: 12 + t * 1176,
    y: 8 + 208 * t * (1 - t),
    color: ['#e2b264', '#c96f66', '#74ab8b'][i % 3],
    delay: (i % 5) * -0.7,
  };
});

const FOREGROUND = [
  { x: 104, base: 902, height: 128 },
  { x: 172, base: 900, height: 98 },
  { x: 44, base: 898, height: 112 },
  { x: 1500, base: 902, height: 136 },
  { x: 1432, base: 900, height: 104 },
  { x: 1568, base: 898, height: 118 },
];

function ridgeY(knots: Knot[], x: number) {
  for (let i = 0; i < knots.length - 1; i += 1) {
    const [x0, y0] = knots[i];
    const [x1, y1] = knots[i + 1];
    if (x >= x0 && x <= x1) {
      const ratio = (x - x0) / (x1 - x0);
      return Math.round(y0 + (y1 - y0) * ratio);
    }
  }
  return knots[knots.length - 1][1];
}

function ridgePath(knots: Knot[], bottom: number, step = 40) {
  let path = `M0 ${bottom}`;
  for (let x = 0; x <= SCENE_WIDTH; x += step) {
    path += ` L${x} ${ridgeY(knots, x)}`;
  }
  return `${path} L${SCENE_WIDTH} ${bottom} Z`;
}

function crestSnow(knots: Knot[], step: number, width: number, opacity: number) {
  const caps = [];
  for (let x = 0; x < SCENE_WIDTH; x += step) {
    const y = ridgeY(knots, x + width / 2);
    caps.push(<rect key={x} x={x} y={y} width={width} height={2} fill="#a9c1d5" opacity={opacity} />);
  }
  return <g>{caps}</g>;
}

function FarPine({ x, base, height, tone }: { x: number; base: number; height: number; tone: string }) {
  const step = 3;
  const half = Math.max(2, Math.round(height * 0.3));
  const rows = [];
  for (let y = 0; y < height; y += step) {
    const width = Math.max(1, Math.round(half * ((y + step) / height)));
    rows.push(<rect key={y} x={x - width} y={base - height + y} width={width * 2} height={step} />);
  }
  return <g fill={tone}>{rows}</g>;
}

const PINE_SEGMENTS = [
  { from: 0, to: 0.48, spread: 0.16 },
  { from: 0.22, to: 0.78, spread: 0.26 },
  { from: 0.5, to: 1, spread: 0.34 },
];

function Pine({
  x,
  base,
  height,
  tone,
  snow = false,
}: {
  x: number;
  base: number;
  height: number;
  tone: string;
  snow?: boolean;
}) {
  const top = base - height;
  const trunk = Math.max(3, Math.round(height * 0.07));
  const trunkWidth = Math.max(2, Math.round(height * 0.035));

  return (
    <g>
      {PINE_SEGMENTS.map((segment, index) => {
        const y0 = top + height * segment.from;
        const y1 = top + height * segment.to;
        const rows = [];
        for (let y = y0; y < y1; y += 2) {
          const ratio = Math.max(0.06, (y - y0) / (y1 - y0));
          const half = Math.max(1, Math.round(height * segment.spread * ratio));
          rows.push(<rect key={y} x={x - half} y={Math.round(y)} width={half * 2} height={2} />);
        }
        const cap = Math.max(2, Math.round(height * segment.spread * 0.55));
        return (
          <g key={index} fill={tone}>
            {rows}
            {snow && (
              <rect
                x={x - cap}
                y={Math.round(y1) - 3}
                width={cap * 2}
                height={2}
                fill="#cfe0ee"
                opacity="0.38"
              />
            )}
          </g>
        );
      })}
      <rect x={x - trunkWidth} y={base - trunk} width={trunkWidth * 2} height={trunk} fill="#050f18" />
    </g>
  );
}

function House({ x, base, width, height }: { x: number; base: number; width: number; height: number }) {
  const roof = base - height;
  return (
    <g>
      <rect x={x} y={roof + 5} width={width} height={height - 5} fill="#0c1e2c" />
      <rect x={x - 2} y={roof} width={width + 4} height={4} fill="#aec4d4" />
      <rect x={x + 3} y={roof - 3} width={width - 6} height={3} fill="#cfe0ec" />
      <rect x={x + 4} y={roof + 10} width={4} height={5} fill="#e8bb6c" />
      <rect x={x + width - 9} y={roof + 10} width={4} height={5} fill="#e8bb6c" opacity="0.6" />
      <rect x={x + width / 2 - 2} y={roof - 7} width={4} height={4} fill="#b7cddd" />
    </g>
  );
}

function Lamp({ x, base }: { x: number; base: number }) {
  return (
    <g>
      <rect x={x - 1} y={base - 46} width="3" height="46" fill="#14293a" />
      <rect x={x - 7} y={base - 61} width="15" height="3" fill="#14293a" />
      <rect x={x - 5} y={base - 58} width="11" height="11" fill="#f0c576" />
      <rect x={x - 3} y={base - 56} width="7" height="6" fill="#fff2d2" />
      <rect x={x - 16} y={base - 66} width="34" height="34" fill="#e8bb6c" opacity="0.06" />
    </g>
  );
}

function WinterSceneArt() {
  return (
    <svg
      className="scene-art"
      viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="#e8f1f9">
        {STARS.map((star, index) => (
          <rect
            key={index}
            className="star"
            x={star.x}
            y={star.y}
            width={star.size}
            height={star.size}
            style={{ '--o': star.opacity } as React.CSSProperties}
          />
        ))}
      </g>

      <g fill="#e6eef7">
        {MOON_ROWS.map((row, index) => (
          <rect key={index} x={row.x} y={row.y} width={row.width} height={row.height} />
        ))}
      </g>
      <g fill="#c2d3e2">
        {MOON_SHADE.map((patch, index) => (
          <rect key={index} x={patch.x} y={patch.y} width={patch.w} height={patch.h} />
        ))}
      </g>

      <path d={ridgePath(BACK_RIDGE, 720)} fill="#163a51" />
      {crestSnow(BACK_RIDGE, 66, 48, 0.24)}
      <g>
        {FAR_TREES.map((tree, index) => (
          <FarPine
            key={`far-${index}`}
            x={tree.x}
            base={ridgeY(BACK_RIDGE, tree.x) + 2}
            height={tree.height}
            tone="#0b2434"
          />
        ))}
      </g>

      <path d={ridgePath(FRONT_RIDGE, 760)} fill="#0f2b3e" />
      {crestSnow(FRONT_RIDGE, 56, 40, 0.26)}
      <g>
        {NEAR_TREES.map((tree, index) => (
          <FarPine
            key={`near-${index}`}
            x={tree.x}
            base={ridgeY(FRONT_RIDGE, tree.x) + 2}
            height={tree.height}
            tone="#071a28"
          />
        ))}
      </g>

      <g>
        {VILLAGE_TREES.map((tree) => (
          <FarPine
            key={`village-${tree.x}`}
            x={tree.x}
            base={ridgeY(FRONT_RIDGE, tree.x) + 2}
            height={tree.height}
            tone="#071a28"
          />
        ))}
      </g>

      <g>
        {HOUSES.map((house, index) => (
          <House
            key={`house-${index}`}
            x={house.x}
            base={ridgeY(FRONT_RIDGE, house.x + house.width / 2) + 3}
            width={house.width}
            height={house.height}
          />
        ))}
      </g>

      <path d={ridgePath(SNOW_RIDGE, SCENE_HEIGHT)} fill="#9db6c8" />
      <path d={ridgePath(BAND_RIDGE, SCENE_HEIGHT)} fill="#c0d3e0" />
      <path d={ridgePath(DEEP_RIDGE, SCENE_HEIGHT)} fill="#dbe7f0" />

      <g fill="#a2b9cb" opacity="0.5">
        <rect x="150" y={ridgeY(DEEP_RIDGE, 150) + 30} width="126" height="4" />
        <rect x="620" y={ridgeY(DEEP_RIDGE, 620) + 44} width="168" height="4" />
        <rect x="1180" y={ridgeY(DEEP_RIDGE, 1180) + 34} width="140" height="4" />
      </g>
      <g fill="#e8f2f9" opacity="0.55">
        <rect x="330" y={ridgeY(DEEP_RIDGE, 330) + 16} width="180" height="4" />
        <rect x="960" y={ridgeY(DEEP_RIDGE, 960) + 62} width="150" height="4" />
        <rect x="1330" y={ridgeY(DEEP_RIDGE, 1330) + 24} width="120" height="4" />
      </g>

      <Lamp x={664} base={635} />
      <Lamp x={900} base={621} />

      <g>
        {FOREGROUND.map((tree, index) => (
          <Pine
            key={`front-${index}`}
            x={tree.x}
            base={tree.base}
            height={tree.height}
            tone="#071620"
            snow
          />
        ))}
      </g>
    </svg>
  );
}

function Garland() {
  return (
    <div className="garland" aria-hidden="true">
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" shapeRendering="crispEdges">
        <g className="garland-wire">
          <path d="M0 8 Q600 112 1200 8" fill="none" stroke="#2a3d4c" strokeWidth="2" />
          {BULBS.map((bulb, index) => (
            <g key={index} className="bulb" style={{ animationDelay: `${bulb.delay}s` }}>
              <rect x={bulb.x - 2} y={bulb.y - 3} width="4" height="4" fill="#2a3d4c" />
              <rect x={bulb.x - 4} y={bulb.y + 1} width="8" height="9" fill={bulb.color} opacity="0.22" />
              <rect x={bulb.x - 3} y={bulb.y} width="6" height="8" fill={bulb.color} />
              <rect x={bulb.x - 2} y={bulb.y + 1} width="2" height="3" fill="#fff4dc" opacity="0.5" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

export default function WinterBackdrop() {
  const snowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = snowRef.current;
    if (!layer) return;
    const onScroll = () => {
      layer.dataset.dim = window.scrollY > 280 ? 'true' : 'false';
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="scene" aria-hidden="true">
        <div className="scene-sky" />
        <WinterSceneArt />
        <div className="scene-haze" />
      </div>
      <div className="snowfall snowfall-front" ref={snowRef} data-dim="false" aria-hidden="true">
        {FLAKES.map((flake, index) => (
          <span
            key={index}
            className="flake"
            style={
              {
                left: `${flake.left}%`,
                width: flake.size,
                height: flake.size,
                animationDuration: `${flake.duration}s`,
                animationDelay: `${flake.delay}s`,
                '--flake-drift': `${flake.drift}px`,
                '--flake-o': flake.opacity,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <Garland />
    </>
  );
}
