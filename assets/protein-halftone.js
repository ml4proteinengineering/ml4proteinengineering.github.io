// GFP backbone projected from PDB entry 1EMA, https://www.rcsb.org/structure/1EMA.
// Each control point stores canvas x, canvas y, normalized depth, and ribbon half-width.
const backbone = [
  [372, 526, 0.27, 5], [410, 523, 0.23, 5], [435, 508, 0.30, 11], [416, 526, 0.37, 11],
  [439, 559, 0.37, 11], [474, 536, 0.36, 11], [468, 523, 0.45, 11], [461, 558, 0.49, 5],
  [498, 556, 0.54, 5], [528, 530, 0.56, 5], [539, 508, 0.49, 13], [575, 487, 0.48, 13],
  [571, 447, 0.47, 13], [596, 420, 0.42, 13], [590, 380, 0.43, 13], [609, 352, 0.37, 13],
  [603, 312, 0.38, 13], [617, 280, 0.33, 13], [607, 243, 0.37, 13], [611, 203, 0.36, 18],
  [596, 178, 0.42, 4], [601, 138, 0.41, 5], [635, 146, 0.36, 5], [650, 172, 0.42, 13],
  [657, 207, 0.38, 13], [658, 244, 0.42, 13], [654, 284, 0.41, 13], [640, 313, 0.47, 13],
  [642, 354, 0.47, 13], [619, 379, 0.52, 13], [617, 420, 0.53, 13], [593, 445, 0.58, 13],
  [562, 470, 0.58, 13], [521, 470, 0.58, 18], [494, 498, 0.61, 4], [457, 489, 0.58, 5],
  [442, 520, 0.63, 5], [447, 496, 0.70, 5], [446, 461, 0.66, 5], [484, 456, 0.69, 13],
  [517, 435, 0.65, 13], [556, 434, 0.68, 13], [582, 408, 0.64, 13], [618, 388, 0.65, 13],
  [626, 354, 0.60, 13], [662, 337, 0.59, 18], [670, 300, 0.55, 4], [698, 309, 0.49, 5],
  [708, 271, 0.46, 5], [717, 262, 0.55, 5], [692, 240, 0.61, 5], [652, 240, 0.59, 5],
  [641, 201, 0.58, 5], [603, 206, 0.61, 5], [589, 226, 0.68, 5], [586, 267, 0.68, 11],
  [546, 268, 0.70, 11], [536, 245, 0.63, 11], [546, 276, 0.57, 11], [526, 307, 0.61, 5],
  [493, 307, 0.56, 5], [517, 305, 0.48, 5], [540, 336, 0.50, 5], [489, 393, 0.46, 5],
  [450, 398, 0.48, 11], [448, 435, 0.44, 11], [463, 447, 0.53, 11], [428, 436, 0.57, 5],
  [407, 466, 0.61, 5], [371, 471, 0.57, 5], [344, 493, 0.62, 5], [328, 525, 0.57, 5],
  [293, 507, 0.56, 5], [310, 475, 0.52, 5], [336, 494, 0.46, 5], [314, 482, 0.39, 5],
  [324, 443, 0.41, 5], [364, 448, 0.41, 5], [376, 426, 0.33, 11], [415, 426, 0.36, 11],
  [422, 466, 0.35, 11], [398, 470, 0.28, 11], [424, 446, 0.23, 5], [456, 472, 0.24, 5],
  [482, 484, 0.21, 5], [482, 455, 0.15, 5], [475, 427, 0.21, 5], [460, 389, 0.22, 13],
  [470, 350, 0.21, 13], [463, 328, 0.29, 13], [463, 288, 0.28, 13], [457, 260, 0.35, 13],
  [457, 222, 0.37, 13], [464, 214, 0.46, 13], [454, 177, 0.50, 18], [473, 165, 0.58, 4],
  [449, 139, 0.62, 5], [465, 101, 0.62, 5], [498, 117, 0.57, 5], [511, 134, 0.49, 5],
  [497, 167, 0.45, 13], [512, 203, 0.42, 13], [504, 219, 0.33, 13], [512, 259, 0.32, 13],
  [511, 287, 0.26, 13], [520, 326, 0.27, 13], [518, 363, 0.23, 13], [511, 395, 0.29, 13],
  [515, 432, 0.25, 13], [535, 467, 0.26, 18], [574, 472, 0.23, 4], [579, 512, 0.23, 5],
  [567, 521, 0.32, 5], [574, 484, 0.36, 13], [545, 456, 0.37, 13], [560, 420, 0.33, 13],
  [548, 382, 0.35, 13], [567, 355, 0.30, 13], [559, 315, 0.32, 13], [567, 278, 0.28, 13],
  [560, 248, 0.34, 13], [558, 208, 0.33, 13], [552, 180, 0.40, 18], [545, 140, 0.38, 4],
  [535, 106, 0.43, 5], [550, 117, 0.51, 5], [558, 89, 0.57, 5], [597, 88, 0.60, 5],
  [585, 83, 0.68, 5], [551, 106, 0.69, 5], [545, 141, 0.73, 5], [561, 164, 0.66, 5],
  [596, 145, 0.63, 5], [600, 132, 0.72, 5], [599, 171, 0.75, 5], [571, 164, 0.82, 5],
  [550, 201, 0.81, 5], [553, 229, 0.88, 5], [567, 265, 0.86, 5], [533, 287, 0.87, 5],
  [499, 295, 0.82, 5], [458, 297, 0.83, 5], [427, 322, 0.81, 5], [404, 312, 0.73, 13],
  [373, 323, 0.68, 13], [378, 324, 0.59, 13], [345, 320, 0.54, 18], [341, 340, 0.46, 4],
  [316, 337, 0.39, 5], [312, 352, 0.30, 5], [321, 331, 0.22, 5], [301, 349, 0.15, 5],
  [315, 322, 0.09, 5], [355, 330, 0.10, 5], [349, 369, 0.13, 5], [366, 358, 0.21, 13],
  [359, 344, 0.29, 13], [360, 308, 0.33, 13], [374, 305, 0.42, 13], [373, 274, 0.48, 13],
  [385, 268, 0.57, 13], [404, 242, 0.63, 13], [437, 250, 0.68, 13], [444, 233, 0.76, 13],
  [484, 225, 0.78, 18], [493, 215, 0.87, 4], [516, 181, 0.88, 5], [544, 179, 0.94, 5],
  [523, 149, 0.99, 5], [490, 172, 1.00, 5], [471, 158, 0.92, 5], [460, 177, 0.84, 13],
  [471, 176, 0.75, 13], [442, 187, 0.69, 13], [450, 206, 0.61, 13], [419, 210, 0.55, 13],
  [424, 242, 0.50, 13], [407, 245, 0.41, 13], [414, 280, 0.37, 13], [407, 301, 0.29, 13],
  [417, 339, 0.26, 13], [415, 356, 0.18, 18], [424, 393, 0.15, 4], [458, 398, 0.10, 5],
  [445, 433, 0.05, 5], [412, 436, 0.00, 5], [397, 468, 0.05, 5], [364, 466, 0.10, 5],
  [365, 448, 0.19, 5], [340, 447, 0.26, 5], [320, 411, 0.27, 5], [308, 407, 0.36, 5],
  [276, 391, 0.40, 5], [284, 360, 0.46, 5], [306, 373, 0.53, 13], [339, 363, 0.58, 13],
  [374, 375, 0.62, 13], [385, 371, 0.71, 13], [424, 364, 0.72, 13], [451, 365, 0.79, 13],
  [492, 359, 0.79, 13], [524, 358, 0.84, 18], [560, 339, 0.82, 4], [595, 350, 0.86, 5],
  [636, 347, 0.85, 5], [666, 375, 0.84, 5], [693, 367, 0.90, 5], [724, 382, 0.85, 5],
  [715, 361, 0.78, 5], [737, 327, 0.76, 5], [719, 316, 0.68, 5], [684, 293, 0.68, 5],
  [654, 320, 0.69, 5], [617, 332, 0.72, 5], [603, 368, 0.75, 5], [563, 374, 0.73, 13],
  [534, 401, 0.76, 13], [496, 398, 0.73, 13], [460, 417, 0.73, 13], [430, 411, 0.68, 13],
  [393, 427, 0.67, 13], [360, 420, 0.62, 18], [323, 412, 0.65, 4], [288, 393, 0.64, 5],
  [267, 423, 0.60, 5],
];

function interpolateBackbone(points) {
  const samples = [];
  const steps = 4;

  for (let index = 0; index < points.length - 1; index++) {
    const start = points[index];
    const end = points[index + 1];
    const previous = points[Math.max(0, index - 1)];
    const next = points[Math.min(points.length - 1, index + 2)];

    for (let step = 0; step < steps; step++) {
      const t = step / steps;
      const t2 = t * t;
      const t3 = t2 * t;

      // Catmull–Rom interpolation keeps the projected backbone smooth.
      samples.push(start.map((value, axis) => {
        const before = previous[axis];
        const after = end[axis];
        const following = next[axis];
        return .5 * (2 * value + (after - before) * t +
          (2 * before - 5 * value + 4 * after - following) * t2 +
          (3 * value - before - 3 * after + following) * t3);
      }));
    }
  }

  samples.push(points[points.length - 1]);
  return samples;
}

function paintDensity(density, samples, width, height) {
  density.fillStyle = '#000';
  density.fillRect(0, 0, width, height);
  density.lineWidth = 26;
  density.lineCap = 'round';
  density.lineJoin = 'round';
  density.strokeStyle = '#353535';
  density.filter = 'blur(12px)';
  density.beginPath();
  density.moveTo(samples[0][0] + 8, samples[0][1] + 13);
  for (const [x, y] of samples) density.lineTo(x + 8, y + 13);
  density.stroke();
  density.filter = 'none';

  const ribbon = samples.map(([x, y, depth, width], index) => {
    const [beforeX, beforeY] = samples[Math.max(0, index - 1)];
    const [afterX, afterY] = samples[Math.min(samples.length - 1, index + 1)];
    const dx = afterX - beforeX;
    const dy = afterY - beforeY;
    const halfWidth = Math.max(2, width);
    const scale = halfWidth / (Math.hypot(dx, dy) || 1);
    return {
      left: [x - dy * scale, y + dx * scale],
      right: [x + dy * scale, y - dx * scale],
      depth,
    };
  });

  // Sorting the ribbon faces by depth leaves the nearer strands legible at crossings.
  const faces = ribbon.slice(0, -1).map((start, index) => ({
    start,
    end: ribbon[index + 1],
    depth: (start.depth + ribbon[index + 1].depth) / 2,
  }));
  faces.sort((a, b) => a.depth - b.depth);
  density.lineWidth = 1;

  for (const {start, end, depth} of faces) {
    const shading = density.createLinearGradient(...start.left, ...start.right);
    const gray = (ink) => {
      const value = Math.round(ink * (.47 + .53 * depth));
      return `rgb(${value}, ${value}, ${value})`;
    };
    shading.addColorStop(0, gray(230));
    shading.addColorStop(.34, gray(125));
    shading.addColorStop(.76, gray(245));
    shading.addColorStop(1, gray(170));
    density.fillStyle = shading;
    density.strokeStyle = shading;
    density.beginPath();
    density.moveTo(...start.left);
    density.lineTo(...end.left);
    density.lineTo(...end.right);
    density.lineTo(...start.right);
    density.closePath();
    density.fill();
    density.stroke();
  }
}

function drawProteinHalftone(canvas) {
  const {width, height} = canvas;
  const pixelRatio = Math.min(window.devicePixelRatio, 2);
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  const context = canvas.getContext('2d');
  const densityCanvas = document.createElement('canvas');
  densityCanvas.width = width;
  densityCanvas.height = height;
  const density = densityCanvas.getContext('2d');

  if (!context || !density) return;

  context.scale(canvas.width / width, canvas.height / height);
  paintDensity(density, interpolateBackbone(backbone), width, height);
  const pixels = density.getImageData(0, 0, width, height).data;
  context.fillStyle = getComputedStyle(canvas).color;
  const spacing = 6;

  for (let y = 3; y < height; y += spacing) {
    for (let x = 3; x < width; x += spacing) {
      const ink = pixels[(y * width + x) * 4] / 255;
      const drift = Math.hypot((x - 439) / 380, (y - 320) / 288);
      const edge = Math.min(x / 125, (width - x) / 72, y / 70, (height - y) / 70, 1);
      const ribbonFade = Math.max(0, Math.min(1, (x - 115) / 250));
      const radius = .57 + 2.3 * Math.pow(ink, .76);
      context.globalAlpha = edge * (Math.max(0, .21 * (1 - drift)) + .79 * ribbonFade * Math.sqrt(ink));
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }
  }
}

drawProteinHalftone(document.getElementById('protein-halftone'));
