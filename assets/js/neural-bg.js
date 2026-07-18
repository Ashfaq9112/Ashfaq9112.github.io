/* ==========================================================================
   NEURAL BACKGROUND — scroll-triggered canvas animation engine
   Each portfolio section transitions to a different neural network state:
   hero → input neurons  |  about → full network  |  skills → ReLU wave
   experience → attention  |  projects → output firing  |  contact → convergence
   ========================================================================== */

class NeuralBg {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.W = 0;
    this.H = 0;
    this.resize();
    window.addEventListener('resize', () => {
      this.resize();
      this._systems = {};
    });

    // Transition state
    this.fromState = 'hero';
    this.toState   = 'hero';
    this.transitioning = false;
    this.transitionStart = 0;
    this.transitionDuration = 1400;

    // Particle system cache (rebuilt on resize)
    this._systems = {};

    this.lastTime = 0;
    requestAnimationFrame(ts => this._animate(ts));
  }

  resize() {
    this.canvas.width  = this.W = window.innerWidth;
    this.canvas.height = this.H = window.innerHeight;
  }

  transitionTo(stateName) {
    const map = {
      hero:       'hero',
      about:      'about',
      skills:     'skills',
      experience: 'experience',
      projects:   'projects',
      research:   'projects',
      education:  'contact',
      contact:    'contact'
    };
    const s = map[stateName] || 'hero';
    if (s === this.toState) return;
    this.fromState = this.toState;
    this.toState   = s;
    this.transitioning    = true;
    this.transitionStart  = performance.now();
  }

  // Smooth cubic ease-in-out
  _ease(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  _animate(now) {
    const dt = now - this.lastTime;
    this.lastTime = now;

    let alpha = 1;
    if (this.transitioning) {
      alpha = Math.min(1, (now - this.transitionStart) / this.transitionDuration);
      if (alpha >= 1) {
        this.fromState = this.toState;
        this.transitioning = false;
        alpha = 1;
      }
    }

    const { ctx, W, H } = this;

    // Single dark background fill
    ctx.fillStyle = '#030812';
    ctx.fillRect(0, 0, W, H);

    if (this.transitioning) {
      const eased = this._ease(alpha);
      ctx.save(); ctx.globalAlpha = 1 - eased;
      this._drawState(ctx, this.fromState, W, H, now);
      ctx.restore();
      ctx.save(); ctx.globalAlpha = eased;
      this._drawState(ctx, this.toState, W, H, now);
      ctx.restore();
    } else {
      this._drawState(ctx, this.toState, W, H, now);
    }

    requestAnimationFrame(ts => this._animate(ts));
  }

  _drawState(ctx, state, W, H, t) {
    switch (state) {
      case 'hero':       this._drawHero(ctx, W, H, t);       break;
      case 'about':      this._drawAbout(ctx, W, H, t);      break;
      case 'skills':     this._drawSkills(ctx, W, H, t);     break;
      case 'experience': this._drawExperience(ctx, W, H, t); break;
      case 'projects':   this._drawProjects(ctx, W, H, t);   break;
      case 'contact':    this._drawContact(ctx, W, H, t);    break;
    }
  }

  // Lazy system getter — rebuilt on first access or after resize
  _sys(key, buildFn) {
    if (!this._systems[key]) {
      this._systems[key] = buildFn(this.W, this.H);
    }
    return this._systems[key];
  }

  // ── SHARED: build a fully-connected layered network ──────────────────────

  _buildNet(W, H, layers) {
    const nodes = [];
    const edges = [];
    const lc = layers.length;
    const padX = W * 0.10;
    const lsp  = (W - padX * 2) / Math.max(lc - 1, 1);
    const seed  = 42;

    layers.forEach((count, li) => {
      const x   = padX + li * lsp;
      const padY = H * 0.12;
      const ysp  = count > 1 ? (H - padY * 2) / (count - 1) : 0;
      for (let ni = 0; ni < count; ni++) {
        const y = count === 1 ? H / 2 : padY + ni * ysp;
        nodes.push({ x, y, layer: li, ni });
      }
    });

    for (let ai = 0; ai < nodes.length; ai++) {
      for (let bi = 0; bi < nodes.length; bi++) {
        if (nodes[bi].layer === nodes[ai].layer + 1) {
          // Deterministic weight from indices
          const w = 0.25 + ((ai * 7 + bi * 13) % 100) / 100 * 0.75;
          edges.push({ a: ai, b: bi, w });
        }
      }
    }
    return { nodes, edges };
  }

  // ── STATE 1: HERO — input layer initialising ─────────────────────────────

  _drawHero(ctx, W, H, t) {
    const sys = this._sys('hero', (W, H) => ({
      net:     this._buildNet(W, H, [4, 6, 6, 4]),
      signals: []
    }));

    const { net } = sys;
    const T = t / 1000;

    // Dim edges — waiting for activation
    net.edges.forEach(e => {
      const a = net.nodes[e.a], b = net.nodes[e.b];
      const alpha = 0.03 + 0.025 * Math.sin(T * 0.4 + e.w * 5);
      ctx.strokeStyle = `rgba(147,197,253,${alpha})`;
      ctx.lineWidth = 0.5;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });

    // Spawn signals from input layer
    if (Math.random() < 0.025) {
      const inputs = net.nodes.filter(n => n.layer === 0);
      const src    = inputs[Math.floor(Math.random() * inputs.length)];
      const srcIdx = net.nodes.indexOf(src);
      const out    = net.edges.filter(e => e.a === srcIdx);
      if (out.length) {
        const edge = out[Math.floor(Math.random() * out.length)];
        sys.signals.push({ edge, p: 0, spd: 0.008 + Math.random() * 0.01 });
      }
    }

    // Propagate & draw signals
    sys.signals = sys.signals.filter(s => {
      s.p += s.spd;
      if (s.p >= 1) {
        const destIdx = s.edge.b;
        const dest    = net.nodes[destIdx];
        if (dest.layer < 3) {
          const out = net.edges.filter(e => e.a === destIdx);
          if (out.length && Math.random() > 0.25) {
            const edge = out[Math.floor(Math.random() * out.length)];
            sys.signals.push({ edge, p: 0, spd: s.spd });
          }
        }
        return false;
      }
      // Draw trail
      const a = net.nodes[s.edge.a], b = net.nodes[s.edge.b];
      for (let i = 4; i >= 0; i--) {
        const tp = Math.max(0, s.p - i * 0.04);
        const tx = a.x + (b.x - a.x) * tp;
        const ty = a.y + (b.y - a.y) * tp;
        ctx.beginPath();
        ctx.arc(tx, ty, 2.5 - i * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147,197,253,${(0.9 - i * 0.17)})`;
        ctx.fill();
      }
      return true;
    });

    // Draw nodes
    net.nodes.forEach((n, i) => {
      const phase  = T * 0.9 + i * 0.45;
      const pulse  = 0.4 + 0.35 * Math.sin(phase);
      const isIn   = n.layer === 0;
      const radius = isIn ? 6 + pulse * 2 : 3.5 + pulse * 0.8;

      if (isIn) {
        // Input node glow ring
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 28);
        grad.addColorStop(0, `rgba(96,165,250,${pulse * 0.35})`);
        grad.addColorStop(1, 'rgba(96,165,250,0)');
        ctx.beginPath(); ctx.arc(n.x, n.y, 28, 0, Math.PI * 2);
        ctx.fillStyle = grad; ctx.fill();
      }

      ctx.beginPath(); ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = isIn
        ? `rgba(147,197,253,${0.65 + pulse * 0.35})`
        : `rgba(99,102,241,${0.15 + pulse * 0.15})`;
      ctx.fill();
    });
  }

  // ── STATE 2: ABOUT — entire network alive ────────────────────────────────

  _drawAbout(ctx, W, H, t) {
    const sys = this._sys('about', (W, H) => ({
      net: this._buildNet(W, H, [5, 7, 7, 5])
    }));

    const { net } = sys;
    const T = t / 1000;

    // Gently pulsing edges across all layers
    net.edges.forEach(e => {
      const a = net.nodes[e.a], b = net.nodes[e.b];
      const phase = T * 1.0 + e.a * 0.15 + e.b * 0.09;
      const alpha = 0.06 + 0.06 * Math.sin(phase);
      const inLeft = net.nodes[e.a].layer <= 1;
      ctx.strokeStyle = inLeft
        ? `rgba(96,165,250,${alpha})`
        : `rgba(167,139,250,${alpha})`;
      ctx.lineWidth = 0.5 + 0.5 * Math.max(0, Math.sin(phase));
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });

    // All nodes glow, colour shifts by layer
    const layerCols = [
      [147, 197, 253],
      [129, 140, 248],
      [167, 139, 250],
      [196, 181, 253]
    ];
    net.nodes.forEach((n, i) => {
      const phase = T * 0.55 + i * 0.48;
      const pulse = 0.5 + 0.4 * Math.sin(phase);
      const [r, g, b] = layerCols[Math.min(n.layer, 3)];

      // Soft outer glow
      ctx.beginPath(); ctx.arc(n.x, n.y, 16, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${pulse * 0.1})`;
      ctx.fill();

      ctx.beginPath(); ctx.arc(n.x, n.y, 4 + pulse * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${0.45 + pulse * 0.4})`;
      ctx.fill();
    });
  }

  // ── STATE 3: SKILLS — ReLU activation wave ───────────────────────────────

  _drawSkills(ctx, W, H, t) {
    const sys = this._sys('skills', (W, H) => {
      const net = this._buildNet(W, H, [6, 8, 8, 6]);
      // Deterministic per-node threshold
      const thresholds = net.nodes.map((_, i) => ((i * 17 + 5) % 100) / 100);
      return { net, thresholds };
    });

    const { net, thresholds } = sys;
    const T = t / 1000;

    // Wave front sweeps L→R in 4 s
    const wavePeriod = 4.0;
    const waveX = ((T % wavePeriod) / wavePeriod) * (W + 120) - 60;

    // Wave glow band
    const wg = ctx.createLinearGradient(waveX - 70, 0, waveX + 70, 0);
    wg.addColorStop(0,   'rgba(59,130,246,0)');
    wg.addColorStop(0.35,'rgba(99,102,241,0.05)');
    wg.addColorStop(0.5, 'rgba(147,197,253,0.10)');
    wg.addColorStop(0.65,'rgba(99,102,241,0.05)');
    wg.addColorStop(1,   'rgba(59,130,246,0)');
    ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);

    net.edges.forEach(e => {
      const a = net.nodes[e.a], b = net.nodes[e.b];
      const mid = (a.x + b.x) / 2;
      const activated = mid < waveX;
      const onFront   = Math.abs(mid - waveX) < 90;
      const base  = activated ? 0.10 + e.w * 0.08 : 0.025;
      const boost = onFront ? 0.09 * (1 - Math.abs(mid - waveX) / 90) : 0;
      ctx.strokeStyle = `rgba(96,165,250,${base + boost})`;
      ctx.lineWidth   = activated ? 0.7 : 0.3;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });

    net.nodes.forEach((n, i) => {
      const thr       = thresholds[i];
      const activated = n.x < waveX;
      const onFront   = Math.abs(n.x - waveX) < 65;
      const reluOn    = activated && thr < 0.62;
      const phase     = T * 2.2 + i * 0.7;
      const pulse     = reluOn ? 0.6 + 0.4 * Math.sin(phase) : 0;
      const frontFlash= onFront ? Math.max(0, 1 - Math.abs(n.x - waveX) / 65) : 0;

      if (reluOn || frontFlash > 0.05) {
        ctx.beginPath(); ctx.arc(n.x, n.y, 22, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96,165,250,${(pulse + frontFlash) * 0.13})`;
        ctx.fill();
      }

      const r = 3.5 + (reluOn ? pulse * 3.5 : 0) + frontFlash * 5;
      const a = activated
        ? (reluOn ? 0.7 + pulse * 0.3 : 0.10)
        : 0.05;
      ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = reluOn
        ? `rgba(147,197,253,${a})`
        : `rgba(30,58,138,${activated ? 0.25 : 0.08})`;
      ctx.fill();
    });

    // Formula annotation
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(96,165,250,0.22)';
    ctx.fillText('ReLU(x) = max(0, x)', 20, H - 20);
  }

  // ── STATE 4: EXPERIENCE — multi-head attention ────────────────────────────

  _drawExperience(ctx, W, H, t) {
    const T = t / 1000;
    const tokenCount = 8;
    const tokenY     = H * 0.56;
    const tsp        = W / (tokenCount + 1);
    const tokens     = Array.from({ length: tokenCount }, (_, i) => ({
      x: tsp * (i + 1), y: tokenY
    }));

    const heads = [
      { rgb: [96,  165, 250], phase: 0.0 },
      { rgb: [167, 139, 250], phase: 1.1 },
      { rgb: [34,  211, 238], phase: 2.3 }
    ];

    // Draw attention arcs
    heads.forEach(head => {
      for (let i = 0; i < tokenCount; i++) {
        for (let j = i + 1; j < tokenCount; j++) {
          const w = 0.25 + 0.6 * Math.abs(Math.sin(T * 0.65 + head.phase + i * 0.38 + j * 0.27));
          if (w < 0.3) continue;
          const span   = j - i;
          const ctrlY  = tokenY - (35 + span * 18 + 25 * Math.sin(T * 0.45 + head.phase + i * 0.2));
          const [r, g, b] = head.rgb;

          ctx.beginPath();
          ctx.moveTo(tokens[i].x, tokens[i].y - 10);
          ctx.quadraticCurveTo((tokens[i].x + tokens[j].x) / 2, ctrlY, tokens[j].x, tokens[j].y - 10);
          ctx.strokeStyle = `rgba(${r},${g},${b},${w * 0.45})`;
          ctx.lineWidth   = w * 2.8;
          ctx.stroke();
        }
      }
    });

    // Token circles
    tokens.forEach((tok, i) => {
      const pulse = 0.4 + 0.3 * Math.sin(T * 1.0 + i * 0.75);

      ctx.beginPath(); ctx.arc(tok.x, tok.y, 15 + pulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(5,15,35,0.85)'; ctx.fill();
      ctx.strokeStyle = `rgba(147,197,253,${0.35 + pulse * 0.4})`;
      ctx.lineWidth = 1.5; ctx.stroke();

      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = `rgba(147,197,253,${0.55 + pulse * 0.35})`;
      ctx.textAlign = 'center';
      ctx.fillText(`t${i}`, tok.x, tok.y + 4);
      ctx.textAlign = 'left';
    });

    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(167,139,250,0.22)';
    ctx.fillText('Attention(Q,K,V) = softmax(QKᵀ/√d)·V', 20, H - 20);
  }

  // ── STATE 5: PROJECTS — output neurons firing ────────────────────────────

  _drawProjects(ctx, W, H, t) {
    const sys = this._sys('projects', (W, H) => ({
      net: this._buildNet(W, H, [4, 6, 5]),
      outputs: Array.from({ length: 5 }, (_, i) => ({
        x: W * 0.84,
        y: H * 0.12 + i * (H * 0.76 / 4),
        offset: i * 620
      })),
      particles: []
    }));

    const { net, outputs } = sys;
    const T = t;

    // Dim background network
    net.edges.forEach(e => {
      const a = net.nodes[e.a], b = net.nodes[e.b];
      ctx.strokeStyle = 'rgba(30,58,138,0.07)';
      ctx.lineWidth = 0.4;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });
    net.nodes.forEach(n => {
      ctx.beginPath(); ctx.arc(n.x, n.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(59,130,246,0.18)'; ctx.fill();
    });

    // Particle streams toward outputs
    if (Math.random() < 0.14) {
      const lastLayer = Math.max(...net.nodes.map(n => n.layer)) - 1;
      const srcs = net.nodes.filter(n => n.layer === lastLayer);
      const src  = srcs[Math.floor(Math.random() * srcs.length)];
      const dst  = outputs[Math.floor(Math.random() * outputs.length)];
      sys.particles.push({ sx: src.x, sy: src.y, dx: dst.x, dy: dst.y, p: 0, spd: 0.014 + Math.random() * 0.018 });
    }
    sys.particles = sys.particles.filter(p => {
      p.p += p.spd;
      const x = p.sx + (p.dx - p.sx) * p.p;
      const y = p.sy + (p.dy - p.sy) * p.p;
      ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(16,185,129,${(1 - p.p) * 0.65})`; ctx.fill();
      return p.p < 1;
    });

    // Output neurons with cascade firing
    const period = 3200;
    outputs.forEach(out => {
      const phase = (T + (period - out.offset)) % period;
      const firing = phase < 420;
      const fi = firing ? Math.max(0, 1 - phase / 420) : 0;

      if (firing) {
        [45 + (420 - phase) * 0.10, 65 + (420 - phase) * 0.16].forEach((r, idx) => {
          ctx.beginPath(); ctx.arc(out.x, out.y, r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(16,185,129,${fi * [0.55, 0.18][idx]})`;
          ctx.lineWidth = [1.8, 0.8][idx]; ctx.stroke();
        });
      }

      const glow = 0.12 + fi * 0.45;
      ctx.beginPath(); ctx.arc(out.x, out.y, 24, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(16,185,129,${glow * 0.28})`; ctx.fill();

      ctx.beginPath(); ctx.arc(out.x, out.y, 8 + fi * 6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${firing ? '52,211,153' : '16,185,129'},${0.38 + fi * 0.62})`; ctx.fill();
    });

    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(52,211,153,0.22)';
    ctx.fillText('ŷ = σ(W·x + b)', 20, H - 20);
  }

  // ── STATE 6: CONTACT — network converged ────────────────────────────────

  _drawContact(ctx, W, H, t) {
    const T = t / 1000;
    const cx = W / 2, cy = H / 2;
    const R  = Math.min(W, H) * 0.22;
    const count = 8;

    const outer = Array.from({ length: count - 1 }, (_, i) => {
      const angle = (i / (count - 1)) * Math.PI * 2 - Math.PI / 2 + T * 0.04;
      const ri    = R * (0.7 + (i % 3) * 0.16);
      return { x: cx + Math.cos(angle) * ri, y: cy + Math.sin(angle) * ri };
    });

    // Spokes to centre
    outer.forEach(n => {
      const p = 0.25 + 0.12 * Math.sin(T * 0.7 + n.x * 0.008);
      ctx.strokeStyle = `rgba(96,165,250,${p * 0.28})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(n.x, n.y); ctx.stroke();
    });

    // Outer nodes
    outer.forEach((n, i) => {
      const pulse = 0.4 + 0.3 * Math.sin(T * 0.6 + i * 0.9);
      ctx.beginPath(); ctx.arc(n.x, n.y, 14, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59,130,246,${pulse * 0.08})`; ctx.fill();
      ctx.beginPath(); ctx.arc(n.x, n.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(147,197,253,${0.38 + pulse * 0.28})`; ctx.fill();
    });

    // Central convergence node
    const mp = 0.5 + 0.5 * Math.sin(T * 1.4);
    [[44, 0.05], [30, 0.10], [16, 0.38]].forEach(([r, a]) => {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(96,165,250,${mp * a})`; ctx.fill();
    });
    ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(219,234,254,${0.7 + mp * 0.3})`; ctx.fill();

    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(96,165,250,0.2)';
    ctx.textAlign = 'center';
    ctx.fillText('∇L(θ) → 0   ✓  converged', cx, H - 20);
    ctx.textAlign = 'left';
  }
}

// Initialise globally — main.js calls window.neuralBg.transitionTo(sectionId)
window.NeuralBg = NeuralBg;
