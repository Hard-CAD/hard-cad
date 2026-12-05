// Aerospace optical-bench PBR rendering engine for WebGL CAD display meshes.
// Inspired by real cleanroom metrology fixtures: satin bead-blasted aluminum micro-wear,
// baked contact/cavity ambient occlusion, diffused lab-bay HDRI, and solid M6 surface plate.
// Note: CAD verification measurements come solely from archived B-Rep evidence.
window.HardCadStudio = {
  _metalMaps: null,
  _benchMaps: null,
  _darkBenchMaps: null,
  _softTex: null,

  _createSoftboxTexture() {
    if (this._softTex) return this._softTex;
    if (typeof document === 'undefined') return null;
    const w = 256, h = 256;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.05, w * 0.5, h * 0.5, w * 0.52);
    grad.addColorStop(0.0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.42, 'rgba(232,239,245,0.78)');
    grad.addColorStop(0.76, 'rgba(130,152,168,0.28)');
    grad.addColorStop(1.0, 'rgba(18,28,36,0.0)');
    ctx.fillStyle = '#141e26';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    const tex = new THREE.CanvasTexture(c);
    this._softTex = tex;
    return tex;
  },

  // Cleanroom / aerospace assembly lab HDRI: soft diffused overhead bays + anodized
  // blue-slate equipment bounce + dark negative fill so flat milled faces never clip to white.
  createEnvironment(renderer) {
    const room = new THREE.Scene();
    room.background = new THREE.Color(0x1b2630);
    const softTex = this._createSoftboxTexture();

    const panels = [
      // Soft off-axis overhead cleanroom skylight bay (avoids harsh +Z mirror glare)
      { position: [-10, -7, 15], size: [16, 11], color: 0xe6eef4, soft: true },
      // Secondary diffused ceiling bay for smooth tonal gradient across top plates
      { position: [11, 9, 13], size: [15, 9], color: 0xd0dfe9, soft: true },
      // Deep aerospace anodized-blue wall reflection (subtle cool depth on vertical faces)
      { position: [-15, 8, 2], size: [18, 12], color: 0x355c74, soft: true },
      // Warm tungsten-neutral side inspection lamp catching chamfers & bore interiors
      { position: [14, -10, 4], size: [12, 9], color: 0xe8d9c8, soft: true },
      // Brushed aluminum optical table upward bounce
      { position: [0, 0, -12], size: [30, 30], color: 0x606b73, soft: false },
      // Dark machine-housing negative-fill baffles for crisp industrial contrast
      { position: [7, -14, 7], size: [13, 9], color: 0x0b1218, soft: false },
      { position: [-13, -11, -1], size: [13, 9], color: 0x0d151c, soft: false },
      { position: [0, 15, 3], size: [16, 10], color: 0x16242f, soft: false },
    ];

    for (const { position, size, color, soft } of panels) {
      const mat = new THREE.MeshBasicMaterial({
        color,
        map: soft ? softTex : null,
        side: THREE.DoubleSide,
      });
      const light = new THREE.Mesh(new THREE.PlaneGeometry(...size), mat);
      light.position.set(...position);
      light.lookAt(0, 0, 0);
      room.add(light);
    }

    const target = new THREE.WebGLCubeRenderTarget(256, {
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
    });
    new THREE.CubeCamera(0.1, 60, target).update(renderer, room);

    for (const panel of room.children) {
      panel.geometry.dispose();
      panel.material.dispose();
    }

    if (!THREE.PMREMGenerator) return target.texture;
    const generator = new THREE.PMREMGenerator(renderer);
    const environment = generator.fromCubemap(target.texture);
    generator.dispose();
    target.dispose();
    return environment.texture;
  },

  // Triplanar box UVs for STLLoader geometries (which ship without UV coordinates).
  computeBoxUVs(geometry, tileSize) {
    const pos = geometry.attributes.position;
    if (!pos) return geometry;
    if (!geometry.attributes.normal) geometry.computeVertexNormals();
    const norm = geometry.attributes.normal;
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    const size = geometry.boundingBox.getSize(new THREE.Vector3());
    const scale = tileSize || Math.max(size.x, size.y, size.z, 1) * 0.55;
    const uvs = new Float32Array(pos.count * 2);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const ax = Math.abs(norm.getX(i));
      const ay = Math.abs(norm.getY(i));
      const az = Math.abs(norm.getZ(i));
      let u, v;
      if (az >= ax && az >= ay) {
        u = x / scale; v = y / scale;
      } else if (ax >= ay && ax >= az) {
        u = y / scale; v = z / scale;
      } else {
        u = x / scale; v = z / scale;
      }
      uvs[i * 2] = u;
      uvs[i * 2 + 1] = v;
    }
    geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    return geometry;
  },

  // Bake fast physical floor-contact, crevice, and interior-bore ambient occlusion into
  // vertex colors so CAD parts sit grounded with Cycles-like crevice shading at 60 FPS.
  bakeContactAO(geometry) {
    const pos = geometry.attributes.position;
    if (!pos) return geometry;
    if (!geometry.attributes.normal) geometry.computeVertexNormals();
    if (!geometry.boundingBox) geometry.computeBoundingBox();
    const norm = geometry.attributes.normal;
    const box = geometry.boundingBox;
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z, 1);
    const cx = (box.min.x + box.max.x) * 0.5;
    const cy = (box.min.y + box.max.y) * 0.5;
    const cz = (box.min.z + box.max.z) * 0.5;
    const colors = new Float32Array(pos.count * 3);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const nx = norm.getX(i), ny = norm.getY(i), nz = norm.getZ(i);

      // 1. Bench contact occlusion near z = minZ (soft realistic darkening where metal meets plate)
      const hFrac = Math.max(0, Math.min(1, (z - box.min.z) / (maxDim * 0.14)));
      const floorAO = 0.72 + 0.28 * Math.pow(hFrac, 0.55);

      // 2. Sky-hemisphere ambient falloff (undersides and downward overhangs receive less ceiling light)
      const skyAO = 0.78 + 0.22 * (nz * 0.5 + 0.5);

      // 3. Interior bore / concave pocket occlusion: normals pointing inward toward the part center
      const rx = x - cx, ry = y - cy, rz = z - cz;
      const rLen = Math.hypot(rx, ry, rz) || 1;
      const outwardDot = (nx * rx + ny * ry + nz * rz) / rLen;
      const cavityAO = outwardDot < -0.15 ? (0.74 + 0.26 * Math.max(0, 1 + outwardDot)) : 1.0;

      const ao = Math.max(0.56, Math.min(1.0, floorAO * skyAO * cavityAO));
      // Very slight cool shift inside occluded shadows (natural cleanroom skylight physics)
      colors[i * 3] = ao * 0.985;
      colors[i * 3 + 1] = ao * 0.995;
      colors[i * 3 + 2] = Math.min(1.0, ao * 1.01);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geometry;
  },

  // Multi-scale satin bead-blasted aerospace aluminum maps: fine isotropic grain + faint
  // handling smudges/patina + subtle machining micro-streaks (eliminates synthetic digital look).
  createAerospaceMetalMaps() {
    if (this._metalMaps) return this._metalMaps;
    if (typeof document === 'undefined') return null;

    const size = 512;
    const makeCanvas = () => {
      const c = document.createElement('canvas');
      c.width = size; c.height = size;
      return [c, c.getContext('2d')];
    };
    const [albC, aCtx] = makeCanvas();
    const [rghC, rCtx] = makeCanvas();
    const [bmpC, bCtx] = makeCanvas();
    if (!aCtx || !rCtx || !bCtx) return null;

    let seed = 8847;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    // Base fills
    aCtx.fillStyle = '#dde2e6';
    aCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#737373'; // ~0.45 base roughness
    rCtx.fillRect(0, 0, size, size);
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);

    // 1. Seamlessly-wrapped soft machining/handling micro-patina clouds
    for (let i = 0; i < 58; i++) {
      const x = rand() * size, y = rand() * size;
      const rad = 32 + rand() * 84;
      const bright = rand() > 0.48;
      for (let ox = -size; ox <= size; ox += size) {
        for (let oy = -size; oy <= size; oy += size) {
          const cx = x + ox, cy = y + oy;
          if (cx + rad < 0 || cx - rad > size || cy + rad < 0 || cy - rad > size) continue;
          const ag = aCtx.createRadialGradient(cx, cy, 2, cx, cy, rad);
          ag.addColorStop(0, bright ? 'rgba(246,249,252,0.10)' : 'rgba(165,176,184,0.11)');
          ag.addColorStop(1, 'rgba(210,216,220,0)');
          aCtx.fillStyle = ag;
          aCtx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);

          const rg = rCtx.createRadialGradient(cx, cy, 2, cx, cy, rad);
          rg.addColorStop(0, bright ? 'rgba(92,92,92,0.24)' : 'rgba(150,150,150,0.24)');
          rg.addColorStop(1, 'rgba(115,115,115,0)');
          rCtx.fillStyle = rg;
          rCtx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
        }
      }
    }

    // 2. Subtle CNC micro-milling strokes
    for (let i = 0; i < 620; i++) {
      const y = Math.floor(rand() * size);
      const x = Math.floor(rand() * size);
      const len = 36 + Math.floor(rand() * 190);
      const bv = Math.floor(114 + rand() * 28);
      bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.22)`;
      bCtx.fillRect(x, y, len, 1);
      if (x + len > size) bCtx.fillRect(0, y, x + len - size, 1);

      const rv = Math.floor(96 + rand() * 44);
      rCtx.fillStyle = `rgba(${rv},${rv},${rv},0.18)`;
      rCtx.fillRect(x, y, len, 1);
    }

    // 3. Fine bead-blasted aluminum isotropic micro-grain (pixel-level tactility)
    const bImg = bCtx.getImageData(0, 0, size, size);
    const rImg = rCtx.getImageData(0, 0, size, size);
    const bd = bImg.data, rd = rImg.data;
    for (let p = 0; p < bd.length; p += 4) {
      const n = (rand() - 0.5) * 22;
      bd[p] = bd[p + 1] = bd[p + 2] = Math.max(0, Math.min(255, bd[p] + n));
      rd[p] = rd[p + 1] = rd[p + 2] = Math.max(55, Math.min(185, rd[p] + n * 0.7));
    }
    bCtx.putImageData(bImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);

    const wrap = (canvas, rep) => {
      const t = new THREE.CanvasTexture(canvas);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(rep, rep);
      if (THREE.sRGBEncoding && canvas === albC) t.encoding = THREE.sRGBEncoding;
      return t;
    };

    this._metalMaps = {
      map: wrap(albC, 2.2),
      roughnessMap: wrap(rghC, 2.2),
      bumpMap: wrap(bmpC, 2.6),
    };
    return this._metalMaps;
  },

  createSteelMaterial(opts) {
    const maps = this.createAerospaceMetalMaps();
    const MatCtor = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const cfg = {
      color: opts.color ?? 0xb8c2ca,
      metalness: opts.metalness ?? 0.78,
      roughness: opts.roughness ?? 0.88, // modulated by roughnessMap -> ~0.35..0.52 satin aluminum
      envMap: opts.envMap || null,
      envMapIntensity: opts.envMapIntensity ?? 1.15,
      map: maps ? maps.map : null,
      bumpMap: maps ? maps.bumpMap : null,
      bumpScale: opts.bumpScale ?? 0.035,
      roughnessMap: maps ? maps.roughnessMap : null,
      vertexColors: opts.vertexColors ?? true,
      wireframe: !!opts.wireframe,
      transparent: !!opts.transparent,
      opacity: opts.opacity ?? 1,
      depthWrite: opts.depthWrite ?? !opts.transparent,
      side: opts.side ?? THREE.FrontSide,
    };
    if (opts.clippingPlanes) cfg.clippingPlanes = opts.clippingPlanes;
    if (MatCtor === THREE.MeshPhysicalMaterial) {
      cfg.clearcoat = opts.clearcoat ?? 0.08;
      cfg.clearcoatRoughness = opts.clearcoatRoughness ?? 0.38;
    }
    return new MatCtor(cfg);
  },

  // Physical aerospace optical breadboard bench (satin aluminum or dark anodized graphite)
  // with engraved M6 countersunk mounting holes & realistic micro-wear — replaces GridHelper.
  _createBenchMaps(dark) {
    const key = dark ? '_darkBenchMaps' : '_benchMaps';
    if (this[key]) return this[key];
    if (typeof document === 'undefined') return null;

    const size = 512;
    const albC = document.createElement('canvas'); albC.width = albC.height = size;
    const rghC = document.createElement('canvas'); rghC.width = rghC.height = size;
    const bmpC = document.createElement('canvas'); bmpC.width = bmpC.height = size;
    const aCtx = albC.getContext('2d'), rCtx = rghC.getContext('2d'), bCtx = bmpC.getContext('2d');
    if (!aCtx || !rCtx || !bCtx) return null;

    let seed = dark ? 3319 : 7193;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    aCtx.fillStyle = dark ? '#243038' : '#b4bcc2';
    aCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = dark ? '#8a8a8a' : '#8e8e8e';
    rCtx.fillRect(0, 0, size, size);
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);

    // Helper to draw seamlessly tiled radial gradients across 512x512 boundaries (zero seams!)
    const drawWrappedBlob = (ctx, x, y, rad, c0, c1) => {
      for (let ox = -size; ox <= size; ox += size) {
        for (let oy = -size; oy <= size; oy += size) {
          const cx = x + ox, cy = y + oy;
          if (cx + rad < 0 || cx - rad > size || cy + rad < 0 || cy - rad > size) continue;
          const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
          g.addColorStop(0, c0);
          g.addColorStop(1, c1);
          ctx.fillStyle = g;
          ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
        }
      }
    };

    // Subtle seamlessly-tiled bench patina & brushed wear
    for (let i = 0; i < 42; i++) {
      const x = rand() * size, y = rand() * size, rad = 48 + rand() * 92;
      drawWrappedBlob(
        aCtx, x, y, rad,
        dark ? 'rgba(54,68,78,0.10)' : 'rgba(154,164,172,0.10)',
        'rgba(0,0,0,0)'
      );
    }
    for (let i = 0; i < 420; i++) {
      const y = Math.floor(rand() * size), x = Math.floor(rand() * size), len = 45 + Math.floor(rand() * 200);
      aCtx.fillStyle = dark ? 'rgba(255,255,255,0.022)' : 'rgba(255,255,255,0.055)';
      aCtx.fillRect(x, y, len, 1);
      if (x + len > size) aCtx.fillRect(0, y, x + len - size, 1);
      bCtx.fillStyle = 'rgba(136,136,136,0.20)';
      bCtx.fillRect(x, y, len, 1);
      if (x + len > size) bCtx.fillRect(0, y, x + len - size, 1);
    }

    // Subtle engraved optical breadboard pitch lines & refined countersunk M6 sockets
    const step = size / 4;
    aCtx.strokeStyle = dark ? 'rgba(110,136,152,0.07)' : 'rgba(84,96,106,0.08)';
    aCtx.lineWidth = 1;
    for (let k = 0; k < 4; k++) {
      const p = Math.round(k * step) + 0.5;
      aCtx.beginPath(); aCtx.moveTo(p, 0); aCtx.lineTo(p, size); aCtx.stroke();
      aCtx.beginPath(); aCtx.moveTo(0, p); aCtx.lineTo(size, p); aCtx.stroke();
    }

    for (let gy = 0; gy < 4; gy++) {
      for (let gx = 0; gx < 4; gx++) {
        const hx = (gx + 0.5) * step;
        const hy = (gy + 0.5) * step;
        // Subtle machined countersink chamfer ring
        const cg = aCtx.createRadialGradient(hx - 1.2, hy - 1.2, 1.5, hx, hy, 6.2);
        cg.addColorStop(0, dark ? '#131b22' : '#6c767e');
        cg.addColorStop(0.55, dark ? '#1a242d' : '#858f97');
        cg.addColorStop(0.78, dark ? '#33424d' : '#cfd6dc');
        cg.addColorStop(1, dark ? 'rgba(36,48,56,0)' : 'rgba(180,188,194,0)');
        aCtx.fillStyle = cg;
        aCtx.beginPath(); aCtx.arc(hx, hy, 6.2, 0, Math.PI * 2); aCtx.fill();

        // Refined muted socket bore (does not compete visually with the CAD part)
        aCtx.fillStyle = dark ? '#121920' : '#68727a';
        aCtx.beginPath(); aCtx.arc(hx, hy, 2.8, 0, Math.PI * 2); aCtx.fill();

        // Depth depression in bump map + matte inside hole in roughness map
        bCtx.fillStyle = '#383838';
        bCtx.beginPath(); bCtx.arc(hx, hy, 4.4, 0, Math.PI * 2); bCtx.fill();
        rCtx.fillStyle = '#dcdcdc';
        rCtx.beginPath(); rCtx.arc(hx, hy, 4.6, 0, Math.PI * 2); rCtx.fill();
      }
    }

    const wrap = (canvas, isColor) => {
      const t = new THREE.CanvasTexture(canvas);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(11, 11);
      t.anisotropy = 4;
      if (isColor && THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
      return t;
    };

    this[key] = {
      map: wrap(albC, true),
      roughnessMap: wrap(rghC, false),
      bumpMap: wrap(bmpC, false),
    };
    return this[key];
  },

  createMetrologyBench(envMap, dark = false) {
    const maps = this._createBenchMaps(dark);
    const mat = new THREE.MeshStandardMaterial({
      color: dark ? 0x2f3d47 : 0xc0c8ce,
      metalness: dark ? 0.52 : 0.62,
      roughness: 0.92,
      envMap: envMap || null,
      envMapIntensity: dark ? 0.65 : 0.72,
      map: maps ? maps.map : null,
      roughnessMap: maps ? maps.roughnessMap : null,
      bumpMap: maps ? maps.bumpMap : null,
      bumpScale: 0.06,
    });
    const bench = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    bench.receiveShadow = true;
    return bench;
  },

  updateMetrologyBenchTheme(bench, dark) {
    if (!bench || !bench.material) return;
    const maps = this._createBenchMaps(dark);
    bench.material.color.setHex(dark ? 0x2f3d47 : 0xc0c8ce);
    bench.material.metalness = dark ? 0.52 : 0.62;
    bench.material.envMapIntensity = dark ? 0.65 : 0.72;
    if (maps) {
      bench.material.map = maps.map;
      bench.material.roughnessMap = maps.roughnessMap;
      bench.material.bumpMap = maps.bumpMap;
    }
    bench.material.needsUpdate = true;
  },

  // Soft baked radial contact shadow decal right under the part footprint on the bench
  createContactShadow() {
    if (typeof document === 'undefined') return null;
    const size = 256;
    const c = document.createElement('canvas'); c.width = c.height = size;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    const g = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.48);
    g.addColorStop(0.0, 'rgba(8,14,19,0.52)');
    g.addColorStop(0.42, 'rgba(10,16,22,0.28)');
    g.addColorStop(0.78, 'rgba(12,18,24,0.08)');
    g.addColorStop(1.0, 'rgba(12,18,24,0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    mesh.renderOrder = 1;
    return mesh;
  },
};
