export const VERTEX_SHADER = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const BACKGROUND_FRAGMENT = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTexture;
uniform float uBrightness;
out vec4 outColor;
void main() {
  vec3 c = texture(uTexture, vUv).rgb * uBrightness;
  outColor = vec4(c, 1.0);
}
`;

export const GLASS_FRAGMENT = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform sampler2D uTexture;
uniform vec2 uCanvasSize;
uniform vec2 uCenter;
uniform vec2 uHalfSize;
uniform float uCornerRadius;
uniform float uIsCircle;
uniform vec2 uMouse;
uniform float uRefraction;
uniform float uEdgeWidth;
uniform float uCursorBoost;
uniform float uChromatic;
uniform float uBlur;
uniform float uFrost;
uniform vec3 uTint;
uniform float uTintOpacity;
uniform float uSpecular;
uniform float uSpecularAngle;
uniform float uPressed;
uniform float uRimLight;

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float shapeDistance(vec2 p) {
  if (uIsCircle > 0.5) {
    return length(p) - min(uHalfSize.x, uHalfSize.y);
  }
  float r = min(uCornerRadius, min(uHalfSize.x, uHalfSize.y) - 1.0);
  return sdRoundBox(p, uHalfSize, r);
}

vec2 shapeGradient(vec2 p) {
  const float e = 1.0;
  float dx = shapeDistance(p + vec2(e, 0.0)) - shapeDistance(p - vec2(e, 0.0));
  float dy = shapeDistance(p + vec2(0.0, e)) - shapeDistance(p - vec2(0.0, e));
  return normalize(vec2(dx, dy) + 1e-5);
}

vec3 sampleBackground(vec2 uv) {
  return texture(uTexture, clamp(uv, 0.001, 0.999)).rgb;
}

vec3 sampleBlurred(vec2 uv, float radius) {
  vec2 px = radius / uCanvasSize;
  vec3 acc = vec3(0.0);
  acc += sampleBackground(uv + px * vec2(-1.0, 0.0));
  acc += sampleBackground(uv + px * vec2(1.0, 0.0));
  acc += sampleBackground(uv + px * vec2(0.0, -1.0));
  acc += sampleBackground(uv + px * vec2(0.0, 1.0));
  acc += sampleBackground(uv + px * vec2(-0.7, -0.7));
  acc += sampleBackground(uv + px * vec2(0.7, -0.7));
  acc += sampleBackground(uv + px * vec2(-0.7, 0.7));
  acc += sampleBackground(uv + px * vec2(0.7, 0.7));
  acc += sampleBackground(uv);
  return acc / 9.0;
}

void main() {
  vec2 fragPx = vec2(vUv.x * uCanvasSize.x, (1.0 - vUv.y) * uCanvasSize.y);
  vec2 uv = vUv;
  vec2 local = fragPx - uCenter;
  float d = shapeDistance(local);

  float alpha = 1.0 - smoothstep(0.0, 2.0, d);
  if (alpha <= 0.001) discard;

  vec2 grad = shapeGradient(local);

  float edgeFactor = smoothstep(-uEdgeWidth, 0.0, d);
  float edgeMask = smoothstep(0.08, 0.92, edgeFactor);
  float inner = smoothstep(-min(uHalfSize.y, uHalfSize.x) * 0.58, -uEdgeWidth * 2.8, d);
  float centerClear = 1.0 - inner;

  float refractAmt = uRefraction * pow(edgeFactor, 1.1) * edgeMask;

  vec2 toMouse = uMouse - uCenter;
  if (length(toMouse) > 2.0) {
    float aMouse = atan(toMouse.y, toMouse.x);
    float aFrag = atan(local.y, local.x);
    float da = abs(atan(sin(aFrag - aMouse), cos(aFrag - aMouse)));
    float radial = smoothstep(uHalfSize.x * 0.22, uHalfSize.x * 0.52, length(local));
    float cursorArc = smoothstep(1.1, 0.0, da) * radial * uCursorBoost * edgeMask;
    refractAmt += cursorArc * uRefraction * 1.35;
  }

  refractAmt *= mix(1.0, 1.25, uPressed);

  vec2 offset = grad * refractAmt * 0.055 * edgeMask;
  float chroma = uChromatic * edgeFactor * edgeMask;

  vec3 sharp = sampleBackground(uv);
  vec3 refracted;
  refracted.r = sampleBackground(uv + offset * (1.0 + chroma)).r;
  refracted.g = sampleBackground(uv + offset).g;
  refracted.b = sampleBackground(uv + offset * (1.0 - chroma)).b;

  vec3 blurred = sampleBlurred(uv, uBlur);
  vec3 col = mix(sharp, refracted, edgeMask);
  col = mix(col, blurred, centerClear * uFrost * 0.45);

  col = mix(col, col + uTint * 0.12, uTintOpacity * 0.65);

  vec2 lightDir = normalize(vec2(cos(uSpecularAngle), sin(uSpecularAngle)));
  float spec = pow(max(dot(grad, lightDir), 0.0), 2.8) * uSpecular;
  col += vec3(spec * (0.25 + edgeFactor * 0.75) + edgeFactor * uRimLight * 0.35);

  col += vec3(edgeFactor * 0.08);

  outColor = vec4(col, alpha);
}
`;
