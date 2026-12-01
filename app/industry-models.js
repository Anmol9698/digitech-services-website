const models = {
  property: {
    color: 0x51906a,
    build({ box, mesh, three }) {
      box(-0.53, -0.05, 0, 0.73, 1.8, 0.66, "main");
      box(0.44, -0.3, -0.12, 0.67, 1.3, 0.68, "light");
      for (const y of [-0.52, -0.13, 0.26, 0.65]) {
        for (const x of [-0.65, -0.41]) box(x, y, 0.34, 0.17, 0.17, 0.04, "light");
      }
      for (const y of [-0.6, -0.23, 0.14]) {
        box(0.44, y, 0.23, 0.37, 0.13, 0.025, "main");
      }
      box(0.43, -0.64, 0.5, 0.55, 0.57, 0.42, "main");
      box(0.43, -0.36, 0.5, 0.68, 0.2, 0.51, "dark");
      box(0.43, -0.65, 0.73, 0.16, 0.38, 0.05, "gold");
      box(-0.53, 0.88, 0, 0.79, 0.12, 0.72, "dark");
      box(-0.53, 1.01, 0, 0.34, 0.15, 0.36, "light");
      mesh(new three.CylinderGeometry(0.05, 0.07, 0.37, 8), -0.89, -0.68, 0.58, "dark");
      mesh(new three.SphereGeometry(0.18, 12, 8), -0.89, -0.44, 0.58, "main");
    },
  },
  education: {
    color: 0x4b79c2,
    build({ box, mesh, three }) {
      box(0, -0.7, 0, 1.8, 0.26, 1.03, "main");
      box(0, -0.65, 0.04, 1.67, 0.17, 1, "light");
      box(0, -0.51, 0, 1.8, 0.1, 1.03, "main");
      box(0, -0.11, 0, 0.82, 0.24, 0.79, "dark");
      box(0, 0.1, 0, 1.33, 0.13, 1.33, "main").rotation.y = Math.PI / 4;
      box(0.51, 0.18, 0.17, 0.72, 0.055, 0.055, "gold");
      box(0.85, 0.04, 0.17, 0.055, 0.29, 0.055, "gold");
      mesh(new three.CylinderGeometry(0.055, 0.1, 0.16, 10), 0.85, -0.17, 0.17, "gold");
      for (const y of [-0.68, -0.62]) box(0.07, y, 0.55, 1.53, 0.02, 0.025, "dark");
      box(-0.43, -0.73, 0.57, 0.14, 0.32, 0.04, "gold");
    },
  },
  construction: {
    color: 0xd99734,
    build({ box, beam }) {
      for (const x of [-0.72, -0.44]) box(x, -0.08, 0, 0.08, 1.7, 0.24, "main");
      for (const y of [-0.72, -0.39, -0.06, 0.27]) {
        beam(-0.72, y, -0.44, y + 0.33, 0.1, "dark");
      }
      for (const y of [0.59, 0.78]) box(0.05, y, 0, 1.87, 0.07, 0.23, "main");
      for (const x of [-0.84, -0.43, -0.02, 0.39]) beam(x, 0.59, x + 0.41, 0.78, 0.1, "dark");
      box(-0.84, 0.47, 0, 0.34, 0.23, 0.29, "dark");
      box(0.65, 0.33, 0, 0.04, 0.55, 0.04, "dark");
      box(0.65, -0.12, 0, 0.55, 0.38, 0.43, "light");
      box(0.65, -0.12, 0.22, 0.1, 0.38, 0.025, "main");
      box(0.65, -0.12, 0.24, 0.55, 0.07, 0.03, "dark");
      box(-0.44, 0.47, 0.17, 0.22, 0.2, 0.18, "light");
      box(-0.44, 0.49, 0.27, 0.13, 0.11, 0.025, "dark");
      box(0.37, -0.77, 0, 0.61, 0.25, 0.47, "main");
      box(-0.58, -0.8, 0, 0.61, 0.16, 0.64, "dark");
    },
  },
  healthcare: {
    color: 0xc65374,
    build({ box, mesh, three }) {
      box(0, -0.25, 0, 1.68, 1.18, 0.61, "main");
      box(0, -0.25, 0.32, 1.51, 1.01, 0.09, "light");
      box(0, -0.25, 0.38, 0.23, 0.62, 0.04, "main");
      box(0, -0.25, 0.38, 0.62, 0.23, 0.04, "main");
      box(0, 0.62, 0, 0.69, 0.12, 0.16, "dark");
      for (const x of [-0.29, 0.29]) box(x, 0.47, 0, 0.11, 0.29, 0.16, "dark");
      for (const x of [-0.57, 0.57]) box(x, 0.25, 0.38, 0.15, 0.22, 0.08, "dark");
      box(0, -0.64, 0.38, 1.4, 0.055, 0.045, "main");
      mesh(new three.CylinderGeometry(0.15, 0.15, 0.37, 16), 0.69, -0.7, 0.51, "dark");
      mesh(new three.CylinderGeometry(0.17, 0.17, 0.11, 16), 0.69, -0.47, 0.51, "light");
      box(0.69, -0.68, 0.67, 0.2, 0.14, 0.03, "light");
    },
  },
  storefront: {
    color: 0x3b9688,
    build({ box }) {
      box(0, -0.31, 0, 1.74, 1.1, 0.83, "light");
      box(0, 0.39, 0, 1.82, 0.34, 0.85, "main");
      box(0, 0.39, 0.44, 1.05, 0.13, 0.035, "light");
      for (let index = 0; index < 6; index++) {
        box(-0.75 + index * 0.3, 0.17, 0.52, 0.3, 0.11, 0.56, index % 2 ? "light" : "main").rotation.x = 0.28;
      }
      box(-0.43, -0.35, 0.43, 0.57, 0.42, 0.035, "main");
      box(-0.43, -0.43, 0.47, 0.64, 0.07, 0.13, "dark");
      for (const [x, height] of [[-0.58, 0.12], [-0.43, 0.18], [-0.28, 0.1]]) {
        box(x, -0.38 + height / 2, 0.48, 0.1, height, 0.08, "gold");
      }
      box(0.44, -0.51, 0.44, 0.47, 0.71, 0.045, "dark");
      box(0.44, -0.33, 0.47, 0.29, 0.27, 0.03, "main");
      box(0.34, -0.48, 0.47, 0.07, 0.1, 0.027, "light");
      box(0.44, -0.84, 0.56, 0.56, 0.08, 0.24, "main");
    },
  },
  office: {
    color: 0x7b5cba,
    build({ box }) {
      box(-0.12, -0.21, 0, 1.6, 1.15, 0.62, "main");
      box(-0.12, -0.06, 0.33, 1.56, 0.72, 0.08, "dark");
      box(-0.12, -0.24, 0.39, 0.27, 0.21, 0.08, "light");
      for (const x of [-0.63, 0.39]) box(x, -0.33, 0.38, 0.09, 0.68, 0.07, "gold");
      box(-0.12, 0.65, 0, 0.66, 0.12, 0.16, "dark");
      box(-0.4, 0.49, 0, 0.11, 0.31, 0.16, "dark");
      box(0.16, 0.49, 0, 0.11, 0.31, 0.16, "dark");
      box(0.64, -0.32, 0.53, 0.49, 0.7, 0.08, "light").rotation.z = -0.22;
      box(0.67, -0.22, 0.58, 0.24, 0.048, 0.022, "main").rotation.z = -0.22;
      box(0.65, -0.35, 0.58, 0.24, 0.048, 0.022, "main").rotation.z = -0.22;
      box(0.63, -0.48, 0.58, 0.16, 0.048, 0.022, "main").rotation.z = -0.22;
    },
  },
  retail: {
    color: 0xc96b47,
    build({ box, mesh, three }) {
      box(-0.4, -0.24, -0.12, 0.95, 1.16, 0.68, "light");
      mesh(new three.TorusGeometry(0.25, 0.05, 8, 18, Math.PI), -0.4, 0.31, 0.04, "main");
      box(0.45, -0.43, 0.32, 0.77, 0.83, 0.6, "main");
      mesh(new three.TorusGeometry(0.2, 0.04, 8, 18, Math.PI), 0.45, -0.03, 0.52, "light");
      box(0.45, -0.43, 0.63, 0.29, 0.09, 0.027, "light");
      box(-0.4, -0.66, 0.23, 0.79, 0.08, 0.04, "main");
      box(0.45, -0.71, 0.64, 0.65, 0.08, 0.04, "dark");
      box(-0.07, 0.13, 0.28, 0.26, 0.36, 0.055, "gold").rotation.z = -0.28;
      box(-0.07, 0.2, 0.32, 0.13, 0.06, 0.025, "dark").rotation.z = -0.28;
    },
  },
  hospitality: {
    color: 0x526ca1,
    build({ mesh, three }) {
      mesh(new three.CylinderGeometry(0.97, 0.8, 0.14, 32), 0, -0.58, 0, "dark");
      mesh(new three.SphereGeometry(0.78, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), 0, -0.48, 0, "light");
      mesh(new three.CylinderGeometry(0.79, 0.8, 0.08, 32), 0, -0.45, 0, "main");
      mesh(new three.SphereGeometry(0.14, 16, 10), 0, 0.38, 0, "main");
      mesh(new three.CylinderGeometry(0.88, 0.91, 0.075, 32), 0, -0.52, 0, "gold");
      mesh(new three.CylinderGeometry(0.18, 0.2, 0.06, 20), 0, 0.3, 0, "gold");
      mesh(new three.CylinderGeometry(0.48, 0.58, 0.08, 32), 0, -0.72, 0, "main");
      for (const x of [-0.57, 0.57]) {
        mesh(new three.TorusGeometry(0.15, 0.039, 8, 18), x, -0.58, 0.73, "gold").rotation.x = Math.PI / 2;
      }
    },
  },
};

export function createIndustryModel(three, sector, RoundedBoxGeometry) {
  const { color, build } = models[sector];
  const model = new three.Group();
  const base = new three.Color(color);
  const colors = {
    main: base,
    light: base.clone().lerp(new three.Color(0xfffaf1), 0.72),
    dark: base.clone().multiplyScalar(0.47),
    gold: new three.Color(0xe6aa4f),
  };
  const materials = {};

  function mesh(geometry, x, y, z, tone) {
    const material = materials[tone] ??= new three.MeshStandardMaterial({
      color: colors[tone],
      roughness: tone === "gold" ? 0.31 : tone === "light" ? 0.48 : 0.62,
      metalness: tone === "gold" ? 0.34 : 0.04,
    });
    const part = new three.Mesh(geometry, material);
    part.position.set(x, y, z);
    model.add(part);
    return part;
  }

  function box(x, y, z, width, height, depth, tone) {
    const shortestSide = Math.min(width, height, depth);
    const geometry = shortestSide >= 0.08
      ? new RoundedBoxGeometry(width, height, depth, 2, Math.min(0.055, shortestSide * 0.22))
      : new three.BoxGeometry(width, height, depth);
    return mesh(geometry, x, y, z, tone);
  }

  function beam(x1, y1, x2, y2, z, tone) {
    const length = Math.hypot(x2 - x1, y2 - y1);
    const part = box((x1 + x2) / 2, (y1 + y2) / 2, z, length, 0.055, 0.075, tone);
    part.rotation.z = Math.atan2(y2 - y1, x2 - x1);
  }

  build({ box, beam, mesh, three });
  box(0, -0.98, 0, 2.26, 0.15, 1.27, "dark");
  return model;
}
