// Aerospace optical-bench PBR rendering engine for WebGL CAD display meshes.
// Features 1024x1024 seamlessly-tiled bead-blasted micro-grain, curved assembly hairline
// scratches (specular-catching in roughnessMap + micro-grooves in bumpMap + bare-metal glint),
// baked contact/cavity AO, diffused cleanroom HDRI, and solid M6 aluminum/anodized surface plates.
// Note: CAD verification measurements come solely from archived B-Rep evidence.
window.HardCadStudio = {
  _metalMaps: {},
  _benchMaps: null,
  _darkBenchMaps: null,
  _softTex: null,

  FINISHES: {
    aluminum: { color: 0xbec7ce, colorRev: 0xb5bfc7, metalness: 0.78, roughness: 0.88, envIntensity: 1.15, clearcoat: 0.08, clearcoatRoughness: 0.36, baseHex: '#dde2e6', scratchAlpha: 0.34 },
    anodized: { color: 0x2a617f, colorRev: 0x245672, metalness: 0.58, roughness: 0.84, envIntensity: 1.22, clearcoat: 0.24, clearcoatRoughness: 0.28, baseHex: '#d4e2ea', scratchAlpha: 0.72 },
    gunmetal: { color: 0x55626c, colorRev: 0x4b5862, metalness: 0.74, roughness: 0.86, envIntensity: 1.20, clearcoat: 0.14, clearcoatRoughness: 0.32, baseHex: '#cfd6dc', scratchAlpha: 0.54 },
  },

  _createSoftboxTexture() {
    if (this._softTex) return this._softTex;
    if (typeof document === 'undefined') return null;
    const w = 256, h = 256;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.05, w * 0.5, h * 0.5, w * 0.52);
    grad.addColorStop(0.0, 'rgba(255,255,255,0.96)');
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

  createEnvironment(renderer) {
    const room = new THREE.Scene();
    room.background = new THREE.Color(0x1b2630);
    const softTex = this._createSoftboxTexture();

    const panels = [
      { position: [-10, -7, 15], size: [16, 11], color: 0xe8eff5, soft: true },
      { position: [11, 9, 13], size: [15, 9], color: 0xd2e0ea, soft: true },
      { position: [-15, 8, 2], size: [18, 12], color: 0x355c74, soft: true },
      { position: [14, -10, 4], size: [12, 9], color: 0xebd9c6, soft: true },
      { position: [0, 0, -12], size: [30, 30], color: 0x606b73, soft: false },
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

      const hFrac = Math.max(0, Math.min(1, (z - box.min.z) / (maxDim * 0.14)));
      const floorAO = 0.72 + 0.28 * Math.pow(hFrac, 0.55);
      const skyAO = 0.78 + 0.22 * (nz * 0.5 + 0.5);

      const rx = x - cx, ry = y - cy, rz = z - cz;
      const rLen = Math.hypot(rx, ry, rz) || 1;
      const outwardDot = (nx * rx + ny * ry + nz * rz) / rLen;
      const cavityAO = outwardDot < -0.15 ? (0.74 + 0.26 * Math.max(0, 1 + outwardDot)) : 1.0;

      const ao = Math.max(0.56, Math.min(1.0, floorAO * skyAO * cavityAO));
      colors[i * 3] = ao * 0.985;
      colors[i * 3 + 1] = ao * 0.995;
      colors[i * 3 + 2] = Math.min(1.0, ao * 1.01);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geometry;
  },

  // Draw a seamlessly-wrapped curved hairline scratch across tile boundaries onto
  // albedo (bare-metal glint), roughness (shiny catchlight), and bump (micro-groove + ridge).
  _drawWrappedScratches(aCtx, rCtx, bCtx, size, rand, count, scratchAlpha, isBench) {
    const strokeWrapped = (ctx, x0, y0, cx, cy, x1, y1, color, width) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      for (let ox = -size; ox <= size; ox += size) {
        for (let oy = -size; oy <= size; oy += size) {
          const minX = Math.min(x0, cx, x1) + ox, maxX = Math.max(x0, cx, x1) + ox;
          const minY = Math.min(y0, cy, y1) + oy, maxY = Math.max(y0, cy, y1) + oy;
          if (maxX < -4 || minX > size + 4 || maxY < -4 || minY > size + 4) continue;
          ctx.beginPath();
          ctx.moveTo(x0 + ox, y0 + oy);
          ctx.quadraticCurveTo(cx + ox, cy + oy, x1 + ox, y1 + oy);
          ctx.stroke();
        }
      }
    };

    for (let i = 0; i < count; i++) {
      const x0 = rand() * size;
      const y0 = rand() * size;
      const angle = rand() * Math.PI * 2;
      const len = (isBench ? 16 : 18) + rand() * (isBench ? 72 : 115);
      const bend = (rand() - 0.5) * len * 0.28;
      const x1 = x0 + Math.cos(angle) * len;
      const y1 = y0 + Math.sin(angle) * len;
      const cx = (x0 + x1) * 0.5 - Math.sin(angle) * bend;
      const cy = (y0 + y1) * 0.5 + Math.cos(angle) * bend;

      const strength = 0.35 + rand() * 0.65;
      const w = (isBench ? 0.55 : 0.55) + rand() * (isBench ? 0.65 : 0.78);
      const roughGain = isBench ? 0.36 : 0.76;
      const bumpGain = isBench ? 0.42 : 0.72;

      // Albedo bare-metal glint along scratch
      strokeWrapped(aCtx, x0, y0, cx, cy, x1, y1, `rgba(244,248,252,${(scratchAlpha * strength).toFixed(3)})`, w);
      // Specular catchlight in roughnessMap (darker = lower roughness = glints when orbiting!)
      strokeWrapped(rCtx, x0, y0, cx, cy, x1, y1, `rgba(34,34,34,${(roughGain * strength).toFixed(3)})`, w * 1.25);
      // Micro-groove + displaced ridge in bumpMap
      strokeWrapped(bCtx, x0, y0, cx, cy, x1, y1, `rgba(38,38,38,${(bumpGain * strength).toFixed(3)})`, w);
      strokeWrapped(bCtx, x0 + 0.85, y0 + 0.85, cx + 0.85, cy + 0.85, x1 + 0.85, y1 + 0.85, `rgba(198,198,198,${(bumpGain * 0.62 * strength).toFixed(3)})`, w * 0.85);
    }

    // Subtle circular assembly wipe / tool scuff marks (breaks up specular reflections)
    const scuffCount = isBench ? 16 : 18;
    const scuffBase = isBench ? 0.09 : 0.16;
    for (let i = 0; i < scuffCount; i++) {
      const x = rand() * size, y = rand() * size;
      const rad = 14 + rand() * 40;
      const a0 = rand() * Math.PI * 2;
      const span = 0.5 + rand() * 1.3;
      for (let ox = -size; ox <= size; ox += size) {
        for (let oy = -size; oy <= size; oy += size) {
          const cx = x + ox, cy = y + oy;
          if (cx + rad < 0 || cx - rad > size || cy + rad < 0 || cy - rad > size) continue;
          rCtx.strokeStyle = `rgba(58,58,58,${(scuffBase + rand() * 0.10).toFixed(3)})`;
          rCtx.lineWidth = 2.2 + rand() * 3.5;
          rCtx.beginPath();
          rCtx.arc(cx, cy, rad, a0, a0 + span);
          rCtx.stroke();
        }
      }
    }
  },

  // 1024x1024 seamless satin bead-blasted aerospace aluminum maps with hairline scratches.
  createAerospaceMetalMaps(finishKey = 'aluminum') {
    const key = this.FINISHES[finishKey] ? finishKey : 'aluminum';
    if (this._metalMaps[key]) return this._metalMaps[key];
    if (typeof document === 'undefined') return null;

    const spec = this.FINISHES[key];
    const size = 1024;
    const makeCanvas = () => {
      const c = document.createElement('canvas');
      c.width = size; c.height = size;
      return [c, c.getContext('2d')];
    };
    const [albC, aCtx] = makeCanvas();
    const [rghC, rCtx] = makeCanvas();
    const [bmpC, bCtx] = makeCanvas();
    if (!aCtx || !rCtx || !bCtx) return null;

    let seed = 8847 + key.length * 131;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    aCtx.fillStyle = spec.baseHex;
    aCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#737373';
    rCtx.fillRect(0, 0, size, size);
    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);

    // 1. Seamlessly-wrapped soft handling/machining micro-patina clouds
    for (let i = 0; i < 64; i++) {
      const x = rand() * size, y = rand() * size;
      const rad = 55 + rand() * 140;
      const bright = rand() > 0.48;
      for (let ox = -size; ox <= size; ox += size) {
        for (let oy = -size; oy <= size; oy += size) {
          const cx = x + ox, cy = y + oy;
          if (cx + rad < 0 || cx - rad > size || cy + rad < 0 || cy - rad > size) continue;
          const ag = aCtx.createRadialGradient(cx, cy, 4, cx, cy, rad);
          ag.addColorStop(0, bright ? 'rgba(246,249,252,0.09)' : 'rgba(155,168,178,0.11)');
          ag.addColorStop(1, 'rgba(210,216,220,0)');
          aCtx.fillStyle = ag;
          aCtx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);

          const rg = rCtx.createRadialGradient(cx, cy, 4, cx, cy, rad);
          rg.addColorStop(0, bright ? 'rgba(86,86,86,0.22)' : 'rgba(154,154,154,0.22)');
          rg.addColorStop(1, 'rgba(115,115,115,0)');
          rCtx.fillStyle = rg;
          rCtx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
        }
      }
    }

    // 2. Fine directional CNC micro-milling strokes
    for (let i = 0; i < 950; i++) {
      const y = Math.floor(rand() * size);
      const x = Math.floor(rand() * size);
      const len = 60 + Math.floor(rand() * 320);
      const bv = Math.floor(114 + rand() * 28);
      bCtx.fillStyle = `rgba(${bv},${bv},${bv},0.20)`;
      bCtx.fillRect(x, y, len, 1);
      if (x + len > size) bCtx.fillRect(0, y, x + len - size, 1);

      const rv = Math.floor(96 + rand() * 44);
      rCtx.fillStyle = `rgba(${rv},${rv},${rv},0.16)`;
      rCtx.fillRect(x, y, len, 1);
      if (x + len > size) rCtx.fillRect(0, y, x + len - size, 1);
    }

    // 3. Organic curved assembly hairline scratches + tool scuffs (key photorealism cue!)
    this._drawWrappedScratches(aCtx, rCtx, bCtx, size, rand, 135, spec.scratchAlpha, false);

    // 4. Fine isotropic bead-blast aluminum micro-grain
    const bImg = bCtx.getImageData(0, 0, size, size);
    const rImg = rCtx.getImageData(0, 0, size, size);
    const bd = bImg.data, rd = rImg.data;
    for (let p = 0; p < bd.length; p += 4) {
      const n = (rand() - 0.5) * 18;
      bd[p] = bd[p + 1] = bd[p + 2] = Math.max(0, Math.min(255, bd[p] + n));
      rd[p] = rd[p + 1] = rd[p + 2] = Math.max(36, Math.min(185, rd[p] + n * 0.6));
    }
    bCtx.putImageData(bImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);

    const wrap = (canvas, isColor) => {
      const t = new THREE.CanvasTexture(canvas);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(1.8, 1.8);
      t.anisotropy = 4;
      if (isColor && THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
      return t;
    };

    this._metalMaps[key] = {
      map: wrap(albC, true),
      roughnessMap: wrap(rghC, false),
      bumpMap: wrap(bmpC, false),
    };
    return this._metalMaps[key];
  },

  createSteelMaterial(opts) {
    const finishKey = opts.finish && this.FINISHES[opts.finish] ? opts.finish : 'aluminum';
    const spec = this.FINISHES[finishKey];
    const maps = this.createAerospaceMetalMaps(finishKey);
    const MatCtor = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const cfg = {
      color: opts.color ?? spec.color,
      metalness: opts.metalness ?? spec.metalness,
      roughness: opts.roughness ?? spec.roughness,
      envMap: opts.envMap || null,
      envMapIntensity: opts.envMapIntensity ?? spec.envIntensity,
      map: maps ? maps.map : null,
      bumpMap: maps ? maps.bumpMap : null,
      bumpScale: opts.bumpScale ?? 0.045,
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
      cfg.clearcoat = opts.clearcoat ?? spec.clearcoat;
      cfg.clearcoatRoughness = opts.clearcoatRoughness ?? spec.clearcoatRoughness;
    }
    return new MatCtor(cfg);
  },

  applyFinish(material, finishKey, isRevision = false) {
    if (!material) return;
    const key = this.FINISHES[finishKey] ? finishKey : 'aluminum';
    const spec = this.FINISHES[key];
    const maps = this.createAerospaceMetalMaps(key);
    material.color.setHex(isRevision ? spec.colorRev : spec.color);
    material.metalness = spec.metalness;
    material.roughness = spec.roughness;
    material.envMapIntensity = spec.envIntensity;
    if ('clearcoat' in material) {
      material.clearcoat = spec.clearcoat;
      material.clearcoatRoughness = spec.clearcoatRoughness;
    }
    if (maps) {
      material.map = maps.map;
      material.roughnessMap = maps.roughnessMap;
      material.bumpMap = maps.bumpMap;
    }
    material.needsUpdate = true;
  },

  // 1024x1024 seamless machined optical breadboard bench with subtle hairline wear scratches
  // and refined countersunk M6 mounting sockets.
  _createBenchMaps(dark) {
    const key = dark ? '_darkBenchMaps' : '_benchMaps';
    if (this[key]) return this[key];
    if (typeof document === 'undefined') return null;

    const size = 1024;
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

    const drawWrappedBlob = (ctx, x, y, rad, c0, c1) => {
      for (let ox = -size; ox <= size; ox += size) {
        for (let oy = -size; oy <= size; oy += size) {
          const cx = x + ox, cy = y + oy;
          if (cx + rad < 0 || cx - rad > size || cy + rad < 0 || cy - rad > size) continue;
          const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
          g.addColorStop(0, c0);
          g.addColorStop(1, c1);
          ctx.fillStyle = g;
          ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
        }
      }
    };

    for (let i = 0; i < 48; i++) {
      const x = rand() * size, y = rand() * size, rad = 85 + rand() * 170;
      drawWrappedBlob(
        aCtx, x, y, rad,
        dark ? 'rgba(54,68,78,0.10)' : 'rgba(154,164,172,0.10)',
        'rgba(0,0,0,0)'
      );
    }

    for (let i = 0; i < 720; i++) {
      const y = Math.floor(rand() * size), x = Math.floor(rand() * size), len = 80 + Math.floor(rand() * 340);
      aCtx.fillStyle = dark ? 'rgba(255,255,255,0.022)' : 'rgba(255,255,255,0.05)';
      aCtx.fillRect(x, y, len, 1);
      if (x + len > size) aCtx.fillRect(0, y, x + len - size, 1);
      bCtx.fillStyle = 'rgba(136,136,136,0.18)';
      bCtx.fillRect(x, y, len, 1);
      if (x + len > size) bCtx.fillRect(0, y, x + len - size, 1);
    }

    // Subtle workshop hairline scratches & sliding-fixture scuffs on the optical bench
    this._drawWrappedScratches(aCtx, rCtx, bCtx, size, rand, 54, dark ? 0.06 : 0.09, true);

    // Subtle engraved optical breadboard pitch lines & refined countersunk M6 sockets
    const step = size / 4;
    aCtx.strokeStyle = dark ? 'rgba(110,136,152,0.07)' : 'rgba(84,96,106,0.08)';
    aCtx.lineWidth = 1.5;
    for (let k = 0; k < 4; k++) {
      const p = Math.round(k * step) + 0.5;
      aCtx.beginPath(); aCtx.moveTo(p, 0); aCtx.lineTo(p, size); aCtx.stroke();
      aCtx.beginPath(); aCtx.moveTo(0, p); aCtx.lineTo(size, p); aCtx.stroke();
    }

    for (let gy = 0; gy < 4; gy++) {
      for (let gx = 0; gx < 4; gx++) {
        const hx = (gx + 0.5) * step;
        const hy = (gy + 0.5) * step;
        const cg = aCtx.createRadialGradient(hx - 2.4, hy - 2.4, 3, hx, hy, 12.2);
        cg.addColorStop(0, dark ? '#131b22' : '#6c767e');
        cg.addColorStop(0.55, dark ? '#1a242d' : '#858f97');
        cg.addColorStop(0.78, dark ? '#33424d' : '#cfd6dc');
        cg.addColorStop(1, dark ? 'rgba(36,48,56,0)' : 'rgba(180,188,194,0)');
        aCtx.fillStyle = cg;
        aCtx.beginPath(); aCtx.arc(hx, hy, 12.2, 0, Math.PI * 2); aCtx.fill();

        aCtx.fillStyle = dark ? '#121920' : '#68727a';
        aCtx.beginPath(); aCtx.arc(hx, hy, 5.6, 0, Math.PI * 2); aCtx.fill();

        bCtx.fillStyle = '#383838';
        bCtx.beginPath(); bCtx.arc(hx, hy, 8.8, 0, Math.PI * 2); bCtx.fill();
        rCtx.fillStyle = '#dcdcdc';
        rCtx.beginPath(); rCtx.arc(hx, hy, 9.2, 0, Math.PI * 2); rCtx.fill();
      }
    }

    const wrap = (canvas, isColor) => {
      const t = new THREE.CanvasTexture(canvas);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(10, 10);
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
