"use client";

import { useEffect, useRef } from "react";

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

function createScene(three, earthMap) {
  const scene = new three.Scene();
  const camera = new three.PerspectiveCamera(35, 1, 0.1, 30);
  camera.position.z = 7.6;
  const sculpture = new three.Group();
  const axis = new three.Group();
  axis.rotation.z = -0.41;
  const earth = new three.Mesh(
    new three.SphereGeometry(1.48, 64, 40),
    new three.MeshStandardMaterial({ map: earthMap, roughness: 0.88 }),
  );
  axis.add(earth, createAtmosphere(three));
  sculpture.add(axis);

  const light = new three.DirectionalLight(0xfff8ec, 2.65);
  light.position.set(-3, 4, 5);
  const rim = new three.DirectionalLight(0x97c8ff, 1.25);
  rim.position.set(-4, -1, -2);
  scene.add(sculpture, light, rim, new three.HemisphereLight(0xe5f2ff, 0x9badc9, 2.3));

  return { scene, camera, sculpture, earth };
}

export default function LiveArt() {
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
        const earthImage = new Image();
        earthImage.src = "/earth-daymap.jpg";
        const [three] = await Promise.all([import("three"), earthImage.decode()]);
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
      const earthMap = new three.Texture(earthImage);
      earthMap.colorSpace = three.SRGBColorSpace;
      earthMap.needsUpdate = true;
      const { scene, camera, sculpture, earth } = createScene(three, earthMap);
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
        earth.rotation.y = elapsed * 0.24;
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
        earthMap.dispose();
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
  }, []);

  return <div className="live-art" ref={hostRef} aria-hidden="true" />;
}
