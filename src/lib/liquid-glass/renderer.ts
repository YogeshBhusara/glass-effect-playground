import {
  BACKGROUND_FRAGMENT,
  GLASS_FRAGMENT,
  VERTEX_SHADER,
} from "./shaders";
import type { GlassUniforms } from "./settings-map";

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Failed to create shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(log ?? "Shader compile failed");
  }
  return shader;
}

function createProgram(
  gl: WebGL2RenderingContext,
  vs: string,
  fs: string,
): WebGLProgram {
  const prog = gl.createProgram();
  if (!prog) throw new Error("Failed to create program");
  const v = compileShader(gl, gl.VERTEX_SHADER, vs);
  const f = compileShader(gl, gl.FRAGMENT_SHADER, fs);
  gl.attachShader(prog, v);
  gl.attachShader(prog, f);
  gl.linkProgram(prog);
  gl.deleteShader(v);
  gl.deleteShader(f);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(prog);
    gl.deleteProgram(prog);
    throw new Error(log ?? "Program link failed");
  }
  return prog;
}

function uploadTexture(
  gl: WebGL2RenderingContext,
  source: TexImageSource,
  texture: WebGLTexture,
): void {
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
}

function createFallbackImage(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 768;
  const ctx = c.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, c.width, c.height);
  g.addColorStop(0, "#1e3a5f");
  g.addColorStop(0.45, "#4c1d95");
  g.addColorStop(1, "#0f766e");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.08})`;
    ctx.beginPath();
    ctx.arc(
      Math.random() * c.width,
      Math.random() * c.height,
      20 + Math.random() * 80,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  return c;
}

export interface GlassInstance {
  centerX: number;
  centerY: number;
  uniforms: GlassUniforms;
  pressed: number;
}

export class LiquidGlassRenderer {
  private gl: WebGL2RenderingContext;
  private bgProgram: WebGLProgram;
  private glassProgram: WebGLProgram;
  private vao: WebGLVertexArrayObject;
  private texture: WebGLTexture;
  private imageUrl = "";
  private imageReady = false;
  private pixelRatio = 1;
  private cssWidth = 1;
  private cssHeight = 1;

  private bgUniforms: {
    texture: WebGLUniformLocation | null;
    brightness: WebGLUniformLocation | null;
  } = { texture: null, brightness: null };

  private glassUniforms: Record<string, WebGLUniformLocation | null> = {};

  constructor(private canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: true,
      premultipliedAlpha: false,
    });
    if (!gl) throw new Error("WebGL2 not supported");
    this.gl = gl;

    this.bgProgram = createProgram(gl, VERTEX_SHADER, BACKGROUND_FRAGMENT);
    this.glassProgram = createProgram(gl, VERTEX_SHADER, GLASS_FRAGMENT);
    this.cacheUniforms();

    this.texture = gl.createTexture()!;
    uploadTexture(gl, createFallbackImage(), this.texture);
    this.imageReady = true;

    this.vao = gl.createVertexArray()!;
    gl.bindVertexArray(this.vao);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );

    for (const prog of [this.bgProgram, this.glassProgram]) {
      const loc = gl.getAttribLocation(prog, "aPosition");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    }
    gl.bindVertexArray(null);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }

  private cacheUniforms(): void {
    const gl = this.gl;
    const bg = this.bgProgram;
    this.bgUniforms.texture = gl.getUniformLocation(bg, "uTexture");
    this.bgUniforms.brightness = gl.getUniformLocation(bg, "uBrightness");

    const names = [
      "uTexture",
      "uCanvasSize",
      "uCenter",
      "uHalfSize",
      "uCornerRadius",
      "uIsCircle",
      "uMouse",
      "uRefraction",
      "uEdgeWidth",
      "uCursorBoost",
      "uChromatic",
      "uBlur",
      "uFrost",
      "uTint",
      "uTintOpacity",
      "uSpecular",
      "uSpecularAngle",
      "uPressed",
      "uRimLight",
    ] as const;
    for (const name of names) {
      this.glassUniforms[name] = gl.getUniformLocation(this.glassProgram, name);
    }
  }

  resize(cssWidth: number, cssHeight: number): void {
    this.cssWidth = Math.max(1, cssWidth);
    this.cssHeight = Math.max(1, cssHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.pixelRatio = dpr;
    const w = Math.floor(this.cssWidth * dpr);
    const h = Math.floor(this.cssHeight * dpr);
    this.canvas.width = w;
    this.canvas.height = h;
    this.canvas.style.width = `${this.cssWidth}px`;
    this.canvas.style.height = `${this.cssHeight}px`;
    this.gl.viewport(0, 0, w, h);
  }

  async loadImage(url: string): Promise<void> {
    if (url === this.imageUrl && this.imageReady) return;
    this.imageUrl = url;

    const tryLoad = (crossOrigin: string | null) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        if (crossOrigin) img.crossOrigin = crossOrigin;
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("load failed"));
        img.src = url;
      });

    try {
      const img = await tryLoad("anonymous");
      uploadTexture(this.gl, img, this.texture);
      this.imageReady = true;
    } catch {
      try {
        const img = await tryLoad(null);
        uploadTexture(this.gl, img, this.texture);
        this.imageReady = true;
      } catch {
        uploadTexture(this.gl, createFallbackImage(), this.texture);
        this.imageReady = true;
      }
    }
  }

  render(
    brightness: number,
    mouse: { x: number; y: number },
    instances: GlassInstance[],
  ): void {
    if (!this.imageReady) return;

    const gl = this.gl;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const px = this.pixelRatio;

    gl.clearColor(0.05, 0.05, 0.08, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.bindVertexArray(this.vao);
    gl.activeTexture(gl.TEXTURE0);

    gl.useProgram(this.bgProgram);
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.uniform1i(this.bgUniforms.texture, 0);
    gl.uniform1f(this.bgUniforms.brightness, brightness);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    gl.useProgram(this.glassProgram);
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    const gu = this.glassUniforms;
    gl.uniform1i(gu.uTexture, 0);
    gl.uniform2f(gu.uCanvasSize, w, h);
    gl.uniform2f(gu.uMouse, mouse.x * w, mouse.y * h);

    for (const inst of instances) {
      const u = inst.uniforms;
      const pressScale = 1 - inst.pressed * 0.02;

      gl.uniform2f(gu.uCenter, inst.centerX * w, inst.centerY * h);
      gl.uniform2f(
        gu.uHalfSize,
        u.halfW * px * pressScale,
        u.halfH * px * pressScale,
      );
      gl.uniform1f(gu.uCornerRadius, u.cornerRadius * px);
      gl.uniform1f(gu.uIsCircle, u.isCircle);
      gl.uniform1f(gu.uRefraction, u.refraction);
      gl.uniform1f(gu.uEdgeWidth, u.edgeWidth * px);
      gl.uniform1f(gu.uCursorBoost, u.cursorBoost);
      gl.uniform1f(gu.uChromatic, u.chromatic);
      gl.uniform1f(gu.uBlur, u.blur * px);
      gl.uniform1f(gu.uFrost, u.frost);
      gl.uniform3f(gu.uTint, u.tint[0], u.tint[1], u.tint[2]);
      gl.uniform1f(gu.uTintOpacity, u.tintOpacity);
      gl.uniform1f(gu.uSpecular, u.specular);
      gl.uniform1f(gu.uSpecularAngle, u.specularAngle);
      gl.uniform1f(gu.uPressed, inst.pressed);
      gl.uniform1f(gu.uRimLight, u.rimLight);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    gl.bindVertexArray(null);
  }

  dispose(): void {
    const gl = this.gl;
    gl.deleteTexture(this.texture);
    gl.deleteProgram(this.bgProgram);
    gl.deleteProgram(this.glassProgram);
    gl.deleteVertexArray(this.vao);
  }
}
