"use client";

import { useEffect, useRef } from "react";

const palettes = {
  hero: [0xffffff, 0x97c8ff],
  blue: [0x6341bd, 0xe8ddff],
  cyan: [0x357f9c, 0xbcefff],
  violet: [0x7847bb, 0xe9d2ff],
};

function createAtmosphere(three) {
  return new three.Mesh(
    new three.SphereGeometry(1.505, 64, 40),
    new three.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: three.AdditiveBlending,
      vertexShader: `
        varying vec3 viewNormal;
        varying vec3 viewDirection;
        void main() {
          vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
          viewNormal = normalize(normalMatrix * normal);
          viewDirection = -viewPosition.xyz;
          gl_Position = projectionMatrix * viewPosition;
        }
      `,
      fragmentShader: `
        varying vec3 viewNormal;
        varying vec3 viewDirection;
        void main() {
          float facing = max(dot(normalize(viewNormal), normalize(viewDirection)), 0.0);
          float limb = pow(1.0 - facing, 3.2) * smoothstep(0.0, 0.19, facing);
          gl_FragColor = vec4(0.30, 0.62, 1.0, limb * 0.68);
        }
      `,
    }),
  );
}

function createScene(three, variant, earthMap) {
  const hero = variant === "hero";
  const [color, accent] = palettes[variant];
  const scene = new three.Scene();
  const camera = new three.PerspectiveCamera(35, 1, 0.1, 30);
  camera.position.z = hero ? 7.6 : 6.2;
  const sculpture = new three.Group();
  scene.add(sculpture);

  const geometries = {
    hero: () => new three.SphereGeometry(1.48, 64, 40),
    blue: () => new three.IcosahedronGeometry(0.96, 0),
    cyan: () => new three.TorusGeometry(0.72, 0.25, 20, 60),
    violet: () => new three.TorusKnotGeometry(0.62, 0.19, 84, 14, 2, 3),
  };
  const shape = new three.Mesh(
    geometries[variant](),
    new three.MeshStandardMaterial({
      color,
      map: earthMap,
      roughness: hero ? 0.88 : 0.26,
      metalness: hero ? 0 : 0.22,
      flatShading: variant === "blue",
    }),
  );
  const axis = new three.Group();
  if (hero) axis.rotation.z = -0.41;
  axis.add(shape);
  if (hero) axis.add(createAtmosphere(three));
  sculpture.add(axis);

  let orbit = null;
  if (!hero) {
    orbit = new three.Mesh(
      new three.TorusGeometry(1.2, 0.012, 8, 100),
      new three.MeshBasicMaterial({ color: accent }),
    );
    orbit.rotation.set(1.05, 0.28, -0.5);
    sculpture.add(orbit);
  }

  const light = new three.DirectionalLight(hero ? 0xfff8ec : 0xfff2fc, hero ? 2.65 : 3.5);
  light.position.set(hero ? -3 : 3, 4, 5);
  const rim = new three.DirectionalLight(accent, hero ? 1.25 : 2.4);
  rim.position.set(-4, -1, -2);
  const fill = hero
    ? new three.HemisphereLight(0xe5f2ff, 0x9badc9, 2.3)
    : new three.HemisphereLight(0xe8d6ff, 0x332042, 1.8);
  scene.add(light, rim, fill);

  return { scene, camera, sculpture, shape, orbit };
}

export default function LiveArt({ variant }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const surface = host.parentElement;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation;
    let loading = false;
    let visible = false;
    let mounted = true;

    async function start() {
      if (!mounted || !visible || motion.matches || loading || animation) return;
      loading = true;
      try {
        const earthImage = variant === "hero" ? new Image() : null;
        if (earthImage) earthImage.src = "/earth-daymap.jpg";
        const [three] = await Promise.all([import("three"), earthImage?.decode()]);
        if (!mounted || !visible || motion.matches) return;
        animation = mountScene(three, earthImage);
      } catch {
        // Leave the static illustration visible if WebGL or the bundle is unavailable.
        if (mounted) intersection.disconnect();
      } finally {
        loading = false;
      }
    }

    function mountScene(three, earthImage) {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
      if (!context) {
        intersection.disconnect();
        return;
      }
      const renderer = new three.WebGLRenderer({ canvas, context, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      const earthMap = earthImage ? new three.Texture(earthImage) : null;
      if (earthMap) {
        earthMap.colorSpace = three.SRGBColorSpace;
        earthMap.needsUpdate = true;
      }
      const { scene, camera, sculpture, shape, orbit } = createScene(three, variant, earthMap);
      let frame = 0;
      let elapsed = 0;
      let previous = 0;
      let pointerX = 0;
      let pointerY = 0;
      let ready = false;

      function resize() {
        const { clientWidth: width, clientHeight: height } = host;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }

      function draw(time) {
        elapsed += previous ? Math.min((time - previous) / 1000, 0.05) : 0;
        previous = time;
        sculpture.rotation.x += (pointerY * 0.32 - sculpture.rotation.x) * 0.06;
        sculpture.rotation.y += (pointerX * 0.4 - sculpture.rotation.y) * 0.06;
        if (earthMap) {
          shape.rotation.y = elapsed * 0.24;
        } else {
          shape.rotation.set(0.3 + elapsed * 0.22, elapsed * 0.43, -0.18);
          orbit.rotation.z = -0.5 + elapsed * 0.18;
          sculpture.position.y = Math.sin(elapsed * 1.35) * 0.11;
        }
        renderer.render(scene, camera);
        if (!ready) {
          host.dataset.ready = "true";
          ready = true;
        }
        frame = requestAnimationFrame(draw);
      }

      function updateLoop() {
        cancelAnimationFrame(frame);
        previous = 0;
        if (visible && !document.hidden) frame = requestAnimationFrame(draw);
      }

      function move(event) {
        if (event.pointerType !== "mouse") return;
        const bounds = surface.getBoundingClientRect();
        pointerX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
        pointerY = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
      }

      function resetPointer() {
        pointerX = 0;
        pointerY = 0;
      }

      function loseContext() {
        intersection.disconnect();
        stop();
      }

      function stop() {
        cancelAnimationFrame(frame);
        sizeObserver.disconnect();
        surface.removeEventListener("pointermove", move);
        surface.removeEventListener("pointerleave", resetPointer);
        document.removeEventListener("visibilitychange", updateLoop);
        canvas.removeEventListener("webglcontextlost", loseContext);
        canvas.remove();
        delete host.dataset.ready;
        const materials = new Set();
        scene.traverse((object) => {
          if (!object.isMesh) return;
          object.geometry.dispose();
          materials.add(object.material);
        });
        materials.forEach((material) => material.dispose());
        earthMap?.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        animation = undefined;
      }

      const sizeObserver = new ResizeObserver(resize);
      sizeObserver.observe(host);
      surface.addEventListener("pointermove", move);
      surface.addEventListener("pointerleave", resetPointer);
      document.addEventListener("visibilitychange", updateLoop);
      canvas.addEventListener("webglcontextlost", loseContext);
      host.append(canvas);
      resize();
      updateLoop();
      return { stop, updateLoop };
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (animation) animation.updateLoop();
      else start();
    });
    intersection.observe(host);

    function updateMotion() {
      if (motion.matches) animation?.stop();
      else start();
    }
    motion.addEventListener("change", updateMotion);

    return () => {
      mounted = false;
      intersection.disconnect();
      motion.removeEventListener("change", updateMotion);
      animation?.stop();
    };
  }, [variant]);

  return <div className="live-art" ref={hostRef} aria-hidden="true" />;
}
