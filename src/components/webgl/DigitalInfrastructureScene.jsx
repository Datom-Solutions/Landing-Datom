import { useEffect, useRef } from 'react';
import { Renderer, Camera, Transform, Program, Mesh, Plane, Geometry } from 'ogl';
import { ScrollTrigger } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useLiteMode } from '../../hooks/usePerformanceMode';
import './DigitalInfrastructureScene.css';

/**
 * Builds vertex and fragment shaders for the topological grid with safe derivative support
 * across WebGL2 (#version 300 es), WebGL1 + OES_standard_derivatives, and software fallback.
 */
function buildGridShaders(isWebgl2, hasDerivatives) {
  const versionHeader = isWebgl2 ? '#version 300 es\n' : '';
  const derivativeHeader =
    !isWebgl2 && hasDerivatives ? '#extension GL_OES_standard_derivatives : enable\n' : '';
  const attr = isWebgl2 ? 'in' : 'attribute';
  const varyOut = isWebgl2 ? 'out' : 'varying';
  const varyIn = isWebgl2 ? 'in' : 'varying';
  const fragDecl = isWebgl2 ? 'out vec4 fragColor;\n' : '';
  const fragOut = isWebgl2 ? 'fragColor' : 'gl_FragColor';
  const derivExpr = hasDerivatives ? 'max(fwidth(scaledUv), vec2(1e-4))' : 'vec2(0.055)';

  const vertex = `${versionHeader}precision highp float;
${attr} vec3 position;
${attr} vec2 uv;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uScrollProgress;
${varyOut} vec2 vUv;
${varyOut} float vElevation;

void main() {
  vUv = uv;
  vec3 pos = position;

  // Wave propagation representing dynamic digital infrastructure data packets
  float wave1 = sin(pos.x * 0.28 + uTime * 0.9) * cos(pos.z * 0.28 + uTime * 0.7) * 1.35;
  float wave2 = sin(pos.x * 0.55 - uTime * 0.6 + uScrollProgress * 6.28) * 0.45;
  pos.y += wave1 + wave2;

  vElevation = pos.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

  const fragment = `${versionHeader}${derivativeHeader}precision highp float;
${varyIn} vec2 vUv;
${varyIn} float vElevation;
uniform float uOpacity;
uniform float uGridScale;
${fragDecl}
void main() {
  // Grid wireframe calculation
  vec2 scaledUv = vUv * uGridScale;
  vec2 deriv = ${derivExpr};
  vec2 grid = abs(fract(scaledUv - 0.5) - 0.5) / deriv;
  float line = 1.0 - min(min(grid.x, grid.y), 1.0);

  // Color ramp from deep cobalt (#1d4ed8) to electric cyan (#38bdf8)
  vec3 deepBlue = vec3(0.06, 0.22, 0.65);
  vec3 electricCyan = vec3(0.22, 0.74, 0.98);
  vec3 color = mix(deepBlue, electricCyan, smoothstep(-1.2, 1.4, vElevation));

  // Depth fog falloff
  float dist = distance(vUv, vec2(0.5));
  float alpha = line * smoothstep(0.55, 0.15, dist) * uOpacity * 0.38;

  ${fragOut} = vec4(color, alpha);
}
`;

  return { vertex, fragment };
}

function isProgramValid(gl, program) {
  return Boolean(
    program?.program &&
    gl.getProgramParameter(program.program, gl.LINK_STATUS) &&
    program.uniformLocations,
  );
}

/**
 * DigitalInfrastructureScene
 * Cinematic WebGL 3D environment powered by OGL.
 * Features an undulating topological data grid and an interconnected constellation network
 * that reacts to scroll position and subtle mouse movement.
 */
export function DigitalInfrastructureScene() {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const liteMode = useLiteMode();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion || liteMode) return undefined;

    let animId = null;
    let isVisible = true;
    const isMobile = window.innerWidth < 768;
    const isLowPower =
      isMobile ||
      (typeof navigator !== 'undefined' &&
        navigator.hardwareConcurrency &&
        navigator.hardwareConcurrency <= 4);

    // ── OGL Setup ──
    let renderer;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: !isMobile && !isLowPower,
        dpr: Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.25),
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    const gl = renderer?.gl;
    if (!gl) return undefined;

    const disposeResources = () => {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      if (gl.canvas && gl.canvas.parentNode) {
        gl.canvas.parentNode.removeChild(gl.canvas);
      }
      const loseContext = gl.getExtension('WEBGL_lose_context');
      if (loseContext) loseContext.loseContext();
    };

    gl.clearColor(0, 0, 0, 0);
    container.appendChild(gl.canvas);

    const camera = new Camera(gl, { fov: 45, near: 0.1, far: 200 });
    camera.position.set(0, 8, 24);
    camera.lookAt([0, 0, 0]);

    const scene = new Transform();

    // ── 1. Topological Wireframe Grid ──
    const gridRows = isMobile ? 20 : isLowPower ? 26 : 32;
    const gridCols = isMobile ? 20 : isLowPower ? 26 : 32;
    const gridPlane = new Plane(gl, {
      width: 44,
      depth: 44,
      widthSegments: gridCols,
      depthSegments: gridRows,
    });

    const hasDerivatives =
      renderer.isWebgl2 || Boolean(gl.getExtension('OES_standard_derivatives'));
    const { vertex: gridVertexShader, fragment: gridFragmentShader } = buildGridShaders(
      renderer.isWebgl2,
      hasDerivatives,
    );

    const gridProgram = new Program(gl, {
      vertex: gridVertexShader,
      fragment: gridFragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uScrollProgress: { value: 0 },
        uOpacity: { value: 0.8 },
        uGridScale: { value: gridCols },
      },
      transparent: true,
      depthTest: false,
    });

    const gridMesh = new Mesh(gl, { geometry: gridPlane, program: gridProgram });
    gridMesh.rotation.x = -Math.PI / 2.3;
    gridMesh.position.y = -6.5;
    gridMesh.position.z = -2;
    gridMesh.setParent(scene);

    // ── 2. Interconnected Constellation Nodes ──
    const nodeCount = isMobile ? 24 : isLowPower ? 34 : 48;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeSpeeds = [];

    for (let i = 0; i < nodeCount; i++) {
      nodePositions[i * 3 + 0] = (Math.random() - 0.5) * 32;
      nodePositions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      nodePositions[i * 3 + 2] = (Math.random() - 0.5) * 22;

      // Normalized to units per second (was ~0.008 per 60fps frame -> ~0.48/sec)
      nodeSpeeds.push({
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        vz: (Math.random() - 0.5) * 0.48,
      });
    }

    const nodeGeometry = new Geometry(gl, {
      position: { size: 3, data: nodePositions },
    });

    const nodeVertexShader = /* glsl */ `
      precision highp float;
      attribute vec3 position;
      uniform mat4 modelViewMatrix;
      uniform mat4 projectionMatrix;

      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = (18.0 / max(-mvPosition.z, 1.0)) * 2.2;
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const nodeFragmentShader = /* glsl */ `
      precision highp float;
      void main() {
        float dist = distance(gl_PointCoord, vec2(0.5));
        if (dist > 0.5) discard;
        float intensity = pow(1.0 - (dist * 2.0), 1.8);
        vec3 glowColor = mix(vec3(0.22, 0.74, 0.98), vec3(0.65, 0.85, 1.0), intensity);
        gl_FragColor = vec4(glowColor, intensity * 0.65);
      }
    `;

    const nodeProgram = new Program(gl, {
      vertex: nodeVertexShader,
      fragment: nodeFragmentShader,
      transparent: true,
      depthTest: false,
    });

    const nodeMesh = new Mesh(gl, {
      geometry: nodeGeometry,
      program: nodeProgram,
      mode: gl.POINTS,
    });
    nodeMesh.setParent(scene);

    // ── 3. Constellation Links (Dynamic Line Segments) ──
    const maxLinks = isMobile ? 32 : isLowPower ? 58 : 88;
    const linkPositions = new Float32Array(maxLinks * 2 * 3);
    const linkGeometry = new Geometry(gl, {
      position: { size: 3, data: linkPositions },
    });

    const linkProgram = new Program(gl, {
      vertex: /* glsl */ `
        precision highp float;
        attribute vec3 position;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        void main() {
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragment: /* glsl */ `
        precision highp float;
        void main() {
          gl_FragColor = vec4(0.22, 0.74, 0.98, 0.16);
        }
      `,
      transparent: true,
      depthTest: false,
    });

    const linkMesh = new Mesh(gl, { geometry: linkGeometry, program: linkProgram, mode: gl.LINES });
    linkMesh.setParent(scene);

    if (
      !isProgramValid(gl, gridProgram) ||
      !isProgramValid(gl, nodeProgram) ||
      !isProgramValid(gl, linkProgram)
    ) {
      disposeResources();
      return undefined;
    }

    // ── Resize Handler ──
    const onResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height);
      camera.perspective({ aspect: width / height });
    };
    window.addEventListener('resize', onResize);
    onResize();

    // ── Scroll & Pointer Reactivity ──
    let targetCameraY = 8;
    let targetCameraX = 0;
    let currentCameraY = 8;
    let currentCameraX = 0;
    let scrollProgress = 0;

    const hasFinePointer =
      window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false;
    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetCameraX = nx * 2.8;
      targetCameraY = 8 - ny * 1.8;
    };
    if (hasFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    // Use ScrollTrigger for zero-reflow scroll progress synced with ScrollSmoother
    const scrollTracker = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        scrollProgress = self.progress;
        gridProgram.uniforms.uScrollProgress.value = scrollProgress;
      },
    });

    // Page visibility check to preserve battery/GPU
    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    // ── Render Loop (Frame-paced & delta-normalized for 30/60/120Hz parity) ──
    // The background is decorative: 30fps is enough and avoids competing with
    // scroll compositing on high-refresh displays.
    const minFrameMs = 1000 / 30;
    let lastTime = 0;
    let prevLinkCount = maxLinks;

    const update = (time) => {
      animId = requestAnimationFrame(update);
      if (!isVisible || gl.isContextLost()) return;

      if (lastTime && time - lastTime < minFrameMs) return;
      const dt = lastTime ? Math.min(0.05, (time - lastTime) * 0.001) : 1 / 60;
      lastTime = time;

      gridProgram.uniforms.uTime.value = time * 0.001;

      // Delta-scaled smooth camera interpolation
      const lerpFactor = 1 - Math.pow(1 - 0.04, dt * 60);
      currentCameraX += (targetCameraX - currentCameraX) * lerpFactor;
      currentCameraY += (targetCameraY - currentCameraY) * lerpFactor;
      camera.position.x = currentCameraX;
      camera.position.y = currentCameraY + scrollProgress * -4;
      camera.position.z = 24 - scrollProgress * 5;
      camera.lookAt([0, -1 - scrollProgress * 3, 0]);

      // Animate node positions
      const pos = nodePositions;
      for (let i = 0; i < nodeCount; i++) {
        pos[i * 3 + 0] += nodeSpeeds[i].vx * dt;
        pos[i * 3 + 1] += nodeSpeeds[i].vy * dt;
        pos[i * 3 + 2] += nodeSpeeds[i].vz * dt;

        // Soft boundary reflection
        if (Math.abs(pos[i * 3 + 0]) > 16) nodeSpeeds[i].vx *= -1;
        if (Math.abs(pos[i * 3 + 1]) > 9) nodeSpeeds[i].vy *= -1;
        if (Math.abs(pos[i * 3 + 2]) > 11) nodeSpeeds[i].vz *= -1;
      }
      nodeGeometry.attributes.position.needsUpdate = true;

      // Update dynamic links between close nodes
      let linkIndex = 0;
      const maxDistSq = 32;
      for (let i = 0; i < nodeCount && linkIndex < maxLinks; i++) {
        const x1 = pos[i * 3 + 0];
        const y1 = pos[i * 3 + 1];
        const z1 = pos[i * 3 + 2];
        for (let j = i + 1; j < nodeCount && linkIndex < maxLinks; j++) {
          const dx = x1 - pos[j * 3 + 0];
          const dy = y1 - pos[j * 3 + 1];
          const dz = z1 - pos[j * 3 + 2];
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 < maxDistSq) {
            const offset = linkIndex * 6;
            linkPositions[offset + 0] = x1;
            linkPositions[offset + 1] = y1;
            linkPositions[offset + 2] = z1;
            linkPositions[offset + 3] = pos[j * 3 + 0];
            linkPositions[offset + 4] = pos[j * 3 + 1];
            linkPositions[offset + 5] = pos[j * 3 + 2];
            linkIndex++;
          }
        }
      }
      // Zero out only previously used tail links
      for (let k = linkIndex * 6; k < prevLinkCount * 6; k++) {
        linkPositions[k] = 0;
      }
      prevLinkCount = linkIndex;
      linkGeometry.attributes.position.needsUpdate = true;

      try {
        renderer.render({ scene, camera });
      } catch {
        if (animId) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      }
    };

    animId = requestAnimationFrame(update);

    // ── Cleanup ──
    return () => {
      window.removeEventListener('resize', onResize);
      if (hasFinePointer) {
        window.removeEventListener('pointermove', onPointerMove);
      }
      scrollTracker.kill();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      disposeResources();
    };
  }, [reducedMotion, liteMode]);

  if (reducedMotion || liteMode) {
    return (
      <div
        className="digital-infrastructure-scene digital-infrastructure-scene--static"
        aria-hidden="true"
      />
    );
  }

  return <div ref={containerRef} className="digital-infrastructure-scene" aria-hidden="true" />;
}
