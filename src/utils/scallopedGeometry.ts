export interface ScallopGeometry {
  width: number;
  height: number;
  inset: number;
  cx: number;
  radius: number;
  archCy: number;
  bottomY: number;
  sideScallops: number;
  stepY: number;
  rSide: number;
  archScallops: number;
  rArch: number;
  svgPath: string;
  dots: Array<{ cx: number; cy: number; r: number }>;
  diamonds: Array<{ x: number; y: number; size: number }>;
  archTeardrops: Array<{ cx: number; cy: number; rx: number; ry: number; deg: number }>;
  flowerCenter: { x: number; y: number };
  sprigs: Array<{ x: number; y: number; rotDeg: number }>;
}

/**
 * Computes exact scalloped-arch paper silhouette & laser-cut lace eyelet coordinates
 * shared by both the React <ScallopedLaceCard> SVG and the 1080x1350 PNG exporter.
 */
export function buildScallopGeometry(width = 360, height = 620): ScallopGeometry {
  const inset = 14 * (width / 360);
  const cx = width / 2;
  const radius = cx - inset;
  const archCy = inset + radius;
  const bottomY = height - inset;

  const sideLen = bottomY - archCy;
  const sideScallops = 17;
  const stepY = sideLen / sideScallops;
  const rSide = stepY / 2;

  const archScallops = 21;
  const archChord = (Math.PI * radius) / archScallops;
  const rArch = archChord / 2;

  let d = `M ${inset.toFixed(2)} ${bottomY.toFixed(2)} `;
  for (let i = 0; i < sideScallops; i++) {
    const y2 = bottomY - (i + 1) * stepY;
    d += `A ${rSide.toFixed(2)} ${rSide.toFixed(2)} 0 0 1 ${inset.toFixed(2)} ${y2.toFixed(2)} `;
  }
  for (let i = 0; i < archScallops; i++) {
    const a2 = Math.PI + ((i + 1) * Math.PI) / archScallops;
    const x2 = cx + radius * Math.cos(a2);
    const y2 = archCy + radius * Math.sin(a2);
    d += `A ${rArch.toFixed(2)} ${rArch.toFixed(2)} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} `;
  }
  for (let i = 0; i < sideScallops; i++) {
    const y2 = archCy + (i + 1) * stepY;
    d += `A ${rSide.toFixed(2)} ${rSide.toFixed(2)} 0 0 1 ${(width - inset).toFixed(2)} ${y2.toFixed(2)} `;
  }
  d += `L ${inset.toFixed(2)} ${bottomY.toFixed(2)} Z`;

  const scale = width / 360;
  const dots: Array<{ cx: number; cy: number; r: number }> = [];
  const dotR = 2.5 * scale;

  for (let i = 0; i < sideScallops; i++) {
    const ym = archCy + (i + 0.5) * stepY;
    dots.push({ cx: inset + 7 * scale, cy: ym, r: dotR });
    dots.push({ cx: width - inset - 7 * scale, cy: ym, r: dotR });
  }
  for (let i = 0; i < archScallops; i++) {
    const am = Math.PI + ((i + 0.5) * Math.PI) / archScallops;
    dots.push({
      cx: cx + (radius - 7 * scale) * Math.cos(am),
      cy: archCy + (radius - 7 * scale) * Math.sin(am),
      r: dotR,
    });
  }
  const bottomDots = 19;
  for (let i = 0; i < bottomDots; i++) {
    const xd = inset + 12 * scale + (i * (width - 2 * inset - 24 * scale)) / (bottomDots - 1);
    dots.push({ cx: xd, cy: bottomY - 7 * scale, r: dotR });
  }

  const diamonds: Array<{ x: number; y: number; size: number }> = [];
  const dSize = 4 * scale;
  for (let y = archCy + 10 * scale; y <= bottomY - 26 * scale; y += 16 * scale) {
    diamonds.push({ x: inset + 20 * scale, y, size: dSize });
    diamonds.push({ x: width - inset - 20 * scale, y, size: dSize });
  }
  for (let x = inset + 24 * scale; x <= width - inset - 24 * scale; x += 16 * scale) {
    diamonds.push({ x, y: bottomY - 20 * scale, size: dSize });
  }

  const archTeardrops: Array<{ cx: number; cy: number; rx: number; ry: number; deg: number }> = [];
  for (let i = 0; i < 16; i++) {
    const a = Math.PI + ((i + 0.5) * Math.PI) / 16;
    if (Math.abs(a - 1.5 * Math.PI) < 0.16) continue;
    archTeardrops.push({
      cx: cx + (radius - 22 * scale) * Math.cos(a),
      cy: archCy + (radius - 22 * scale) * Math.sin(a),
      rx: 2.3 * scale,
      ry: 5.2 * scale,
      deg: (a * 180) / Math.PI + 90,
    });
  }

  const flowerCenter = { x: cx, y: archCy - radius + 28 * scale };

  const sprigs = [
    { x: inset + 30 * scale, y: archCy - 92 * scale, rotDeg: -35 },
    { x: width - inset - 30 * scale, y: archCy - 92 * scale, rotDeg: 35 },
    { x: inset + 27 * scale, y: archCy + 110 * scale, rotDeg: 0 },
    { x: width - inset - 27 * scale, y: archCy + 110 * scale, rotDeg: 180 },
    { x: inset + 27 * scale, y: bottomY - 125 * scale, rotDeg: 0 },
    { x: width - inset - 27 * scale, y: bottomY - 125 * scale, rotDeg: 180 },
  ];

  return {
    width,
    height,
    inset,
    cx,
    radius,
    archCy,
    bottomY,
    sideScallops,
    stepY,
    rSide,
    archScallops,
    rArch,
    svgPath: d,
    dots,
    diamonds,
    archTeardrops,
    flowerCenter,
    sprigs,
  };
}

function leafSvgPath(cx: number, cy: number, len: number, wid: number, angleDeg: number): string {
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const rot = (x: number, y: number): [number, number] => [cx + x * cos - y * sin, cy + x * sin + y * cos];
  const [x0, y0] = rot(0, 0);
  const [c1x, c1y] = rot(len * 0.35, -wid);
  const [c2x, c2y] = rot(len * 0.72, -wid * 0.7);
  const [tipX, tipY] = rot(len, 0);
  const [c3x, c3y] = rot(len * 0.72, wid * 0.7);
  const [c4x, c4y] = rot(len * 0.35, wid);
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${tipX.toFixed(1)} ${tipY.toFixed(1)} C ${c3x.toFixed(1)} ${c3y.toFixed(1)}, ${c4x.toFixed(1)} ${c4y.toFixed(1)}, ${x0.toFixed(1)} ${y0.toFixed(1)} Z`;
}

export interface BranchDefinition {
  stems: string[];
  leaves: string[];
}

export const LEFT_BRANCH: BranchDefinition = {
  stems: [
    "M -24 -10 Q 125 140 248 418",
    "M 45 64 Q 146 66 258 112",
    "M 96 132 Q 52 246 42 366",
  ],
  leaves: [
    [18, 34, 118, 28, -8],
    [48, 62, 134, 30, 32],
    [96, 72, 128, 28, -14],
    [148, 86, 118, 25, 16],
    [196, 102, 104, 22, -6],
    [78, 120, 146, 34, 74],
    [112, 168, 152, 34, 38],
    [68, 210, 126, 28, 104],
    [152, 232, 142, 31, 18],
    [58, 274, 118, 26, 86],
    [188, 294, 124, 27, 52],
    [218, 352, 110, 24, 34],
    [238, 396, 94, 20, 68],
  ].map(([x, y, l, wd, ang]) => leafSvgPath(x, y, l, wd, ang)),
};

export const RIGHT_BRANCH: BranchDefinition = {
  stems: [
    "M 444 -14 Q 296 136 184 406",
    "M 358 64 Q 254 58 148 104",
    "M 304 136 Q 356 238 364 352",
  ],
  leaves: [
    [402, 32, 120, 27, 186],
    [366, 62, 132, 30, 148],
    [310, 68, 124, 26, 192],
    [256, 84, 112, 24, 164],
    [204, 98, 98, 21, 186],
    [332, 124, 142, 32, 106],
    [296, 172, 146, 32, 144],
    [344, 218, 120, 26, 76],
    [254, 236, 132, 29, 162],
    [352, 278, 110, 24, 98],
    [226, 298, 118, 25, 126],
    [196, 356, 102, 22, 144],
  ].map(([x, y, l, wd, ang]) => leafSvgPath(x, y, l, wd, ang)),
};
