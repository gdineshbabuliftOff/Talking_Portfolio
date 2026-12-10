/* GLSL for the hero scene. Kept small and branch-free so it runs on integrated GPUs. */

export const particleVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSize;
  uniform float uFocus;
  attribute float aScale;
  attribute vec3 aSeed;
  varying float vAlpha;
  varying float vMix;

  void main() {
    vec3 p = position;
    p.x += sin(uTime * 0.08 + aSeed.x * 6.2831) * 0.35;
    p.y += cos(uTime * 0.06 + aSeed.y * 6.2831) * 0.35;
    p.z += sin(uTime * 0.05 + aSeed.z * 6.2831) * 0.25;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float depth = -mv.z;
    // Fake depth of field: points away from the focal plane grow and fade like bokeh.
    float blur = clamp(abs(depth - uFocus) / 7.0, 0.0, 1.0);
    gl_PointSize = uSize * aScale * uPixelRatio * (1.0 + blur * 3.0) * (7.0 / max(depth, 0.5));
    vAlpha = mix(0.95, 0.12, blur) * smoothstep(32.0, 6.0, depth) * smoothstep(0.5, 2.0, depth);
    vMix = aSeed.x;
    gl_Position = projectionMatrix * mv;
  }
`;

export const particleFragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vAlpha;
  varying float vMix;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = pow(smoothstep(0.5, 0.0, d), 1.6);
    vec3 c = mix(uColorA, uColorB, vMix);
    gl_FragColor = vec4(c, a * vAlpha);
  }
`;

export const coreVertex = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;

  void main() {
    vec3 p = position;
    float n = sin(p.x * 3.0 + uTime * 0.9) * sin(p.y * 3.4 + uTime * 0.7) * sin(p.z * 2.8 + uTime * 0.8);
    p += normal * n * 0.07;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    vPos = position;
    gl_Position = projectionMatrix * mv;
  }
`;

export const coreFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vPos;

  void main() {
    float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.4);
    float bands = sin(vPos.y * 9.0 + uTime * 1.1 + sin(vPos.x * 4.0 + uTime) * 1.6) * 0.5 + 0.5;
    vec3 col = mix(uColorA, uColorB, bands);
    col = mix(col, uColorC, fres);
    float alpha = 0.22 + fres * 0.85;
    gl_FragColor = vec4(col * (0.55 + fres * 1.5), alpha);
  }
`;

export const synapseVertex = /* glsl */ `
  attribute float aProgress;
  attribute float aOffset;
  varying float vProgress;
  varying float vOffset;

  void main() {
    vProgress = aProgress;
    vOffset = aOffset;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const synapseFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uBase;
  varying float vProgress;
  varying float vOffset;

  void main() {
    // A bright "signal" travels along each connection.
    float t = fract(vProgress - uTime * 0.28 + vOffset);
    float pulse = smoothstep(0.86, 1.0, t);
    gl_FragColor = vec4(uColor, uBase + pulse * 0.85);
  }
`;
