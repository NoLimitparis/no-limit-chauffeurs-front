// Gradients of the Figma file, drawn exactly as designed.
//
// Figma describes a gradient with a matrix that turns the box (0 → 1 on both axes)
// into the gradient's own space. CSS gradients cannot be stretched that way, so each
// one becomes a small SVG used as a CSS background and stretched to the section.

const invert = ([[a, c, e], [b, d, f]]) => {
  const det = a * d - b * c;
  return [d / det, -b / det, -c / det, a / det, (c * f - d * e) / det, (b * e - a * f) / det];
};

export const svgMatrix = (matrix) => `matrix(${invert(matrix).map((n) => +n.toFixed(4)).join(" ")})`;

// stops: [position 0-1, colour, opacity 0-1]
export function gradient(type, matrix, stops) {
  const units = `gradientUnits="userSpaceOnUse" gradientTransform="${svgMatrix(matrix)}"`;
  const colours = stops
    .map(([at, colour, opacity = 1]) => `<stop offset="${at}" stop-color="${colour}" stop-opacity="${opacity}"/>`)
    .join("");
  const shape = type === "radial"
    ? `<radialGradient id="g" cx=".5" cy=".5" r=".5" ${units}>${colours}</radialGradient>`
    : `<linearGradient id="g" x1="0" y1=".5" x2="1" y2=".5" ${units}>${colours}</linearGradient>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1" preserveAspectRatio="none"><defs>${shape}</defs><rect width="1" height="1" fill="url(#g)"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const BLACK = "#000000";
const diagonal = (matrix) => (colour) => gradient("linear", matrix, [[0, BLACK], [1, colour]]);
const glow = (matrix) => (colour) => gradient("radial", matrix, [[0, colour, 0.9], [1, colour, 0]]);

// The light and dark areas Gavin reuses from page to page. Each takes a colour.
export const diagonalA = diagonal([[0.473, 0.627, -0.324], [-0.627, 0.078, 0.95]]);
export const diagonalB = diagonal([[-0.672, -0.603, 0.709], [1.536, -0.168, 0.266]]);
export const diagonalC = diagonal([[-0.605, -0.595, 0.698], [0.596, -0.102, 0.406]]);
export const diagonalD = diagonal([[0.398, -0.427, 0.342], [0.448, 0.038, 0.078]]);
export const diagonalE = diagonal([[-0.587, 0.707, -0.041], [-1.668, -0.28, 0.912]]);
export const glowLeft = glow([[1.4, 0, 0.108], [0, 0.76, 0.12]]);
export const glowRight = glow([[1.4, 0, -0.508], [0, 0.76, 0.12]]);
export const fadeTop = (colour) => gradient("linear", [[0, 3.44, -0.19], [-3.44, 0, 2.22]], [[0, colour], [1, colour, 0]]);
export const golden = gradient("radial", [[0, -1.742, 1.833], [0.993, 0, 0.003]], [[0, "#5a441d"], [1, "#5a441d", 0]]);
export const conciergeCards = gradient("linear", [[0.339, 1.295, -0.875], [-0.57, 0.191, 0.787]], [[0, "#62441f", 0], [1, "#62441f"]]);
export const conciergeRequests = gradient("linear", [[-0.617, -1.306, 0.865], [1.849, -0.381, -0.048]], [[0, "#664c2a", 0], [1, "#664c2a"]]);
export const roadshowNight = gradient("radial", [[0, -1.424, 1.935], [1.424, 0, -0.212]], [[0, "#141c28"], [1, "#141c28", 0]]);
export const roadshowRail = gradient("linear", [[1.172, 0, -0.09], [0, 1.601, -0.282]], [[0, "#141c28", 0], [0.492, "#141c28"], [1, "#141c28", 0]]);
export const roadshowCities = gradient("radial", [[0, 1.286, 0.5], [-1.286, 0, 1.143]], [[0, "#141c28"], [1, "#141c28", 0]]);

// Position of the wave photograph in its section.
export const WAVES = {
  A: { matrix: [[-0.798, -0.07, 0.984], [0.556, -0.907, 0.399]], fade: "linear-gradient(180deg,#000 6.44%,transparent 17.3%)" },
  B: { matrix: [[-0.845, -0.074, 1.006], [0.588, -0.96, 0.613]], fade: "linear-gradient(180deg,#000 6.4%,transparent 24.4%)" },
};
