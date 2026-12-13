import {
  EVENT_DETAILS,
  INVITATION_COPY,
  formatKeepsakeSalutation,
} from "../data/invitation";
import {
  LEFT_BRANCH,
  RIGHT_BRANCH,
  buildScallopGeometry,
  type BranchDefinition,
} from "./scallopedGeometry";

export interface KeepsakeResult {
  dataUrl: string;
  blob: Blob;
  fileName: string;
  salutation: string;
}

const CANVAS_W = 1080;
const CANVAS_H = 1350;

function drawSoftBranchShadow(
  ctx: CanvasRenderingContext2D,
  branch: BranchDefinition,
  x: number,
  y: number,
  scaleX: number,
  scaleY: number,
  blurPx: number,
  color: string
) {
  // Draw offscreen-shifted by -4000px and project a soft Gaussian shadow back into view
  // so it blurs uniformly across Chrome, Firefox, and iOS Safari without ctx.filter.
  const shift = 4000;
  ctx.save();
  ctx.translate(x - shift, y);
  ctx.scale(scaleX, scaleY);
  ctx.shadowColor = color;
  ctx.shadowBlur = blurPx;
  ctx.shadowOffsetX = shift;
  ctx.shadowOffsetY = 0;
  ctx.fillStyle = "#000000";
  ctx.strokeStyle = "#000000";
  ctx.lineCap = "round";

  branch.stems.forEach((d, idx) => {
    ctx.lineWidth = idx === 0 ? 11 : 7;
    ctx.stroke(new Path2D(d));
  });
  for (const d of branch.leaves) {
    ctx.fill(new Path2D(d));
  }
  ctx.restore();
}

function drawOpenEnvelopeRight(ctx: CanvasRenderingContext2D) {
  // Coordinates match 2x of Figma Screen 05 (x=400, y=152, w=612, h=904)
  ctx.save();
  ctx.translate(400, 152);
  ctx.scale(612 / 320, 904 / 320);

  // Soft envelope shadow onto sunlit blush linen
  ctx.save();
  ctx.shadowColor = "rgba(87, 56, 64, 0.16)";
  ctx.shadowBlur = 44;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 20;
  const outerPath = new Path2D(
    "M 2 112 L 98 10 C 107 2 118 0 160 0 C 202 0 213 2 222 10 L 318 112 L 318 316 C 318 318 316 320 314 320 L 6 320 C 4 320 2 318 2 316 Z"
  );
  ctx.fillStyle = "#F5E9EB";
  ctx.fill(outerPath);
  ctx.restore();

  ctx.strokeStyle = "#E2CACD";
  ctx.lineWidth = 1;
  ctx.stroke(outerPath);

  // Clipped vertical dusty-blush linen stripes inside the open flap
  ctx.save();
  const flapClip = new Path2D(
    "M 6 112 L 100 12 C 108 4 118 2 160 2 C 202 2 212 4 220 12 L 314 112 L 314 198 L 6 198 Z"
  );
  ctx.clip(flapClip);
  ctx.fillStyle = "#FAF2F3";
  ctx.fillRect(6, 2, 308, 196);
  for (let x = 14; x <= 306; x += 12) {
    ctx.fillStyle = "#DFBFC3";
    ctx.fillRect(x, 4, 6, 196);
    ctx.fillStyle = "rgba(207, 169, 175, 0.55)";
    ctx.fillRect(x + 6, 4, 1.5, 196);
  }
  ctx.restore();

  // Crease line
  ctx.beginPath();
  ctx.moveTo(2, 112);
  ctx.lineTo(318, 112);
  ctx.strokeStyle = "#DFC5C8";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Front pocket V-flaps
  const leftFlap = new Path2D("M 2 112 L 160 226 L 2 318 Z");
  ctx.fillStyle = "#F8EEEF";
  ctx.fill(leftFlap);
  ctx.strokeStyle = "#E4CED1";
  ctx.lineWidth = 0.9;
  ctx.stroke(leftFlap);

  const rightFlap = new Path2D("M 318 112 L 160 226 L 318 318 Z");
  ctx.fillStyle = "#F5E9EB";
  ctx.fill(rightFlap);
  ctx.stroke(rightFlap);

  const bottomFlap = new Path2D(
    "M 3 319 L 152 214 C 157 210 163 210 168 214 L 317 319 Z"
  );
  ctx.fillStyle = "#FBF5F6";
  ctx.fill(bottomFlap);
  ctx.stroke(bottomFlap);

  ctx.restore();
}

function drawScallopedLaceCard(ctx: CanvasRenderingContext2D) {
  const cardX = 92;
  const cardY = 64;
  const cardW = 744;
  const cardH = 1220;
  const geo = buildScallopGeometry(cardW, cardH);
  const scale = cardW / 360;

  ctx.save();
  ctx.translate(cardX, cardY);

  const paperPath = new Path2D(geo.svgPath);

  // Soft warm rose-tinted paper drop shadow
  ctx.save();
  ctx.shadowColor = "rgba(87, 56, 64, 0.16)";
  ctx.shadowBlur = 46;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = "#FDF9F8";
  ctx.fill(paperPath);
  ctx.restore();

  ctx.strokeStyle = "#EAD8DB";
  ctx.lineWidth = 2;
  ctx.stroke(paperPath);

  // Eyelet dots
  ctx.fillStyle = "rgba(217, 190, 194, 0.72)";
  for (const d of geo.dots) {
    ctx.beginPath();
    ctx.arc(d.cx, d.cy, d.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Diamond cutouts
  ctx.fillStyle = "rgba(212, 181, 186, 0.68)";
  for (const dm of geo.diamonds) {
    ctx.beginPath();
    ctx.moveTo(dm.x, dm.y - dm.size);
    ctx.lineTo(dm.x + dm.size, dm.y);
    ctx.lineTo(dm.x, dm.y + dm.size);
    ctx.lineTo(dm.x - dm.size, dm.y);
    ctx.closePath();
    ctx.fill();
  }

  // Arch teardrop cutouts
  ctx.fillStyle = "rgba(212, 181, 186, 0.74)";
  for (const td of geo.archTeardrops) {
    ctx.save();
    ctx.translate(td.cx, td.cy);
    ctx.rotate((td.deg * Math.PI) / 180);
    ctx.beginPath();
    ctx.ellipse(0, 0, td.rx, td.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Top-apex 6-petal flower medallion + flanking scrolls
  const fx = geo.flowerCenter.x;
  const fy = geo.flowerCenter.y;
  ctx.fillStyle = "#C89EA5";
  ctx.beginPath();
  ctx.arc(fx, fy, 2.7 * scale, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#D4B5BA";
  for (let k = 0; k < 6; k++) {
    const pa = (k * Math.PI) / 3;
    const px = fx + 8 * scale * Math.cos(pa);
    const py = fy + 8 * scale * Math.sin(pa);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(pa);
    ctx.beginPath();
    ctx.ellipse(0, 0, 4 * scale, 2.2 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.strokeStyle = "#D4B5BA";
  ctx.lineWidth = 2 * scale;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(fx - 21 * scale, fy + 4 * scale);
  ctx.bezierCurveTo(
    fx - 36 * scale,
    fy - 2 * scale,
    fx - 44 * scale,
    fy + 11 * scale,
    fx - 32 * scale,
    fy + 16 * scale
  );
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(fx + 21 * scale, fy + 4 * scale);
  ctx.bezierCurveTo(
    fx + 36 * scale,
    fy - 2 * scale,
    fx + 44 * scale,
    fy + 11 * scale,
    fx + 32 * scale,
    fy + 16 * scale
  );
  ctx.stroke();

  // Side 3-leaf sprigs
  ctx.fillStyle = "rgba(212, 181, 186, 0.72)";
  for (const s of geo.sprigs) {
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate((s.rotDeg * Math.PI) / 180);

    const drawPetal = (cx: number, cy: number, rx: number, ry: number, deg: number) => {
      ctx.save();
      ctx.translate(cx * scale, cy * scale);
      ctx.rotate((deg * Math.PI) / 180);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * scale, ry * scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawPetal(4.5, -4.5, 3.4, 1.5, -30);
    drawPetal(5.2, 0, 3.8, 1.5, 0);
    drawPetal(4.5, 4.5, 3.4, 1.5, 30);
    ctx.restore();
  }

  ctx.restore();
}

function drawTrackedCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  y: number,
  letterSpacingPx: number
) {
  const chars = [...text];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const totalW =
    widths.reduce((a, b) => a + b, 0) + Math.max(0, chars.length - 1) * letterSpacingPx;
  let cursor = cx - totalW / 2;
  ctx.textAlign = "left";
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cursor, y);
    cursor += widths[i] + letterSpacingPx;
  }
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function renderKeepsakeCard(guestName: string): Promise<KeepsakeResult> {
  await document.fonts.ready;
  await Promise.all([
    document.fonts.load('400 64px "Great Vibes"'),
    document.fonts.load('italic 500 32px "Cormorant Garamond"'),
    document.fonts.load('500 24px "Cormorant Garamond"'),
    document.fonts.load('600 22px "Cormorant Garamond"'),
    document.fonts.load('600 16px "Montserrat"'),
    document.fonts.load('500 16px "Montserrat"'),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not initialize 2D canvas context.");
  }

  // 1. Sunlit Soft Blush-Pink background gradient
  const grad = ctx.createLinearGradient(0, 0, CANVAS_W * 0.85, CANVAS_H);
  grad.addColorStop(0, "#F1E3E4");
  grad.addColorStop(0.52, "#DEC9CB");
  grad.addColorStop(1, "#EBDCDD");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Soft warm-pearl sunlight highlight pool
  const poolGrad = ctx.createRadialGradient(480, 420, 40, 480, 420, 520);
  poolGrad.addColorStop(0, "rgba(255, 248, 249, 0.34)");
  poolGrad.addColorStop(1, "rgba(255, 248, 249, 0)");
  ctx.fillStyle = poolGrad;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // 2. Botanical foliage sunlight shadows
  drawSoftBranchShadow(ctx, LEFT_BRANCH, -150, -70, 2.1, 2.1, 44, "rgba(138, 104, 112, 0.16)");
  drawSoftBranchShadow(ctx, LEFT_BRANCH, -90, -40, 1.85, 1.85, 22, "rgba(116, 82, 90, 0.21)");
  drawSoftBranchShadow(ctx, RIGHT_BRANCH, 410, -20, 1.95, 1.95, 42, "rgba(138, 104, 112, 0.15)");
  drawSoftBranchShadow(ctx, RIGHT_BRANCH, 470, 16, 1.75, 1.75, 22, "rgba(116, 82, 90, 0.19)");
  drawSoftBranchShadow(ctx, RIGHT_BRANCH, 430, 750, 1.85, 1.85, 34, "rgba(125, 91, 99, 0.16)");

  // 3. Open blush-striped envelope peeking behind right side
  drawOpenEnvelopeRight(ctx);

  // 4. Scalloped Lace Arch Card
  drawScallopedLaceCard(ctx);

  // 5. Typography inside Scalloped Lace Arch (centered at x = 92 + 372 = 464)
  const centerX = 464;
  ctx.textBaseline = "top";

  // Delicate cross emblem
  ctx.strokeStyle = "#C8949B";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(centerX, 248);
  ctx.lineTo(centerX, 280);
  ctx.moveTo(centerX - 10, 258);
  ctx.lineTo(centerX + 10, 258);
  ctx.stroke();

  // Eyebrow
  ctx.fillStyle = "#84666B";
  ctx.font = '600 16px "Montserrat", sans-serif';
  drawTrackedCenteredText(ctx, INVITATION_COPY.eyebrow, centerX, 300, 2.4);

  // Script Heading ("Mandyy's Christening")
  ctx.fillStyle = "#4D383B";
  ctx.font = '400 64px "Great Vibes", cursive';
  ctx.textAlign = "center";
  ctx.fillText(INVITATION_COPY.keepsakeTitle, centerX, 336);

  // Personalized Salutation
  const salutation = formatKeepsakeSalutation(guestName);
  ctx.fillStyle = "#4D383B";
  ctx.font = 'italic 500 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(salutation, centerX, 428);

  // Body paragraphs
  ctx.font = '500 23.5px "Cormorant Garamond", Georgia, serif';
  const maxBodyWidth = 438;
  const lineHeight = 34;
  let yCursor = 488;

  for (const para of INVITATION_COPY.paragraphs) {
    const lines = wrapLines(ctx, para, maxBodyWidth);
    for (const line of lines) {
      ctx.fillText(line, centerX, yCursor);
      yCursor += lineHeight;
    }
    yCursor += 18;
  }

  // Sign-off ("Love, Mandyy")
  ctx.font = '400 48px "Great Vibes", cursive';
  ctx.fillStyle = "#4D383B";
  ctx.fillText(
    `${INVITATION_COPY.signOffPrefix} ${INVITATION_COPY.signOffName}`,
    centerX,
    Math.max(yCursor + 8, 892)
  );

  // Thin dusty-rose hairline divider
  const divY = Math.max(yCursor + 84, 976);
  ctx.fillStyle = "#C8949B";
  ctx.fillRect(centerX - 130, divY, 260, 2);

  // Event footer inside lower arch
  ctx.fillStyle = "#4D383B";
  ctx.font = '600 16px "Montserrat", sans-serif';
  drawTrackedCenteredText(
    ctx,
    `${EVENT_DETAILS.whenShort}  •  ${EVENT_DETAILS.time}`,
    centerX,
    divY + 26,
    1.6
  );

  ctx.fillStyle = "#84666B";
  ctx.font = '600 22.5px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = "center";
  ctx.fillText(EVENT_DETAILS.venueShortLines[0], centerX, divY + 62);
  ctx.fillText(EVENT_DETAILS.venueShortLines[1], centerX, divY + 92);

  ctx.font = '500 15.5px "Montserrat", sans-serif';
  drawTrackedCenteredText(
    ctx,
    `WHAT TO WEAR: ${EVENT_DETAILS.attire.toUpperCase()}`,
    centerX,
    divY + 140,
    1.6
  );

  const dataUrl = canvas.toDataURL("image/png");
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => {
      if (b) resolve(b);
      else reject(new Error("Could not export PNG blob."));
    }, "image/png");
  });

  const slug =
    guestName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "guest";

  return {
    dataUrl,
    blob,
    fileName: `mandyys-christening-${slug}.png`,
    salutation,
  };
}
