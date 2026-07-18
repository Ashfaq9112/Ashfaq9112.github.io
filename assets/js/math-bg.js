/* =========================================================================
   MATH UNIVERSE BACKGROUND
   Scroll-triggered canvas animation: floating math symbols that shift per
   section, a large watermark equation, and a subtle coordinate grid.

   Each section reveals a different area of mathematics:
     hero       → calculus · gradient descent    (amber)
     about      → statistics · probability       (sky blue)
     skills     → neural network notation        (mint green)
     experience → Bayesian inference             (lavender)
     projects   → transformers · attention       (cyan)
     research   → variational inference · RAG    (rose)
     education  → optimisation convergence       (emerald)
     contact    → QED · optimal point found      (warm gold)

   Public API:  new MathBg(canvasId)
                instance.transitionTo(sectionId)
   ========================================================================= */

/* ── Config ──────────────────────────────────────────────────────────────── */
const _MU = {

  syms: {
    hero: [
      '∇L(θ)', '∂/∂x', 'Σᵢ', '∫∞', '∈ℝⁿ', 'σ(x)',
      '⊗', '‖θ‖', 'argmin', '∂L/∂w', 'xᵀy', 'det(A)'
    ],
    about: [
      'P(A|B)', 'E[X]', 'Var(X)', 'μ,σ²', 'N(0,I)',
      'Cov(X,Y)', 'CDF', 'PDF', 'p(x)', 'χ²', 'Bayes', 'prior'
    ],
    skills: [
      'W·x+b', 'ReLU(x)', 'tanh(z)', 'σ(Wx)', '‖W‖₂',
      'backprop', '∑wᵢxᵢ', 'L2', 'act(z)', 'h₁→h₂', 'bias', 'layer'
    ],
    experience: [
      'P(y|x)', 'KL(p‖q)', 'E_q[log p]', 'p(θ|D)',
      'argmax', 'MLE', 'MAP', 'logit(p)', 'prior', 'posterior', 'β', 'λ'
    ],
    projects: [
      'Attn(Q,K,V)', 'QKᵀ/√d', 'softmax(z)', 'MHA',
      'LoRA', 'Δw=BA', 'rank-r', 'hₗ', 'z→y', 'embed(x)', 'pos_enc', 'FFN'
    ],
    research: [
      'ELBO', 'β-VAE', 'z~q(z|x)', 'KL div',
      '∫p(z)dz', '∇²L', 'sparse', 'dense', 'rerank', 'BM25', 'RAG', 'query→doc'
    ],
    education: [
      '∇L→0', 'θ*', 'converge', 'learning η',
      'loss↘', 'val_acc↗', 'SGD', 'Adam', 'momentum', 'scheduler', 'local min', 'epoch'
    ],
    contact: [
      '✓', 'QED', '∎', 'θ* found', 'loss=0',
      'optimal', '∇L=0', 'P(hire)≈1', 'max(value)', 'argmax(fit)', 'converged', '✉'
    ]
  },

  /* Large faint central equation per section */
  watermarks: {
    hero:       '∇L(θ)',
    about:      'P(x|θ)',
    skills:     'f(x)=Wx+b',
    experience: 'P(y|x)',
    projects:   'Attn(Q,K,V)',
    research:   'ELBO',
    education:  '∇L→0',
    contact:    'θ*'
  },

  /* RGB triples — used in rgba() strings */
  colors: {
    hero:       '251,191,36',    /* amber / warm gold       */
    about:      '147,197,253',   /* sky blue                */
    skills:     '134,239,172',   /* mint green              */
    experience: '196,181,253',   /* lavender                */
    projects:   '103,232,249',   /* cyan                    */
    research:   '249,168,212',   /* rose / pink             */
    education:  '167,243,208',   /* emerald                 */
    contact:    '253,230,138'    /* warm gold (lighter)     */
  },

  bg:           '#09050f',
  gridSpacing:  80,
  duration:     1400             /* ms cross-fade           */
};

/* ── MathBg class ─────────────────────────────────────────────────────────── */
class MathBg {

  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this._from     = 'hero';
    this._to       = 'hero';
    this._state    = 'hero';
    this._progress = 1;          /* 1 = settled, 0 = start of transition */
    this._startTs  = null;

    this._particles = [];
    this._resize();
    window.addEventListener('resize', () => this._resize());

    this._raf = requestAnimationFrame(ts => this._tick(ts));
  }

  /* ── Public ────────────────────────────────────────────────────────────── */

  transitionTo(sectionId) {
    const valid = Object.keys(_MU.colors);
    const s = valid.includes(sectionId) ? sectionId : 'hero';
    if (s === this._to) return;
    this._from    = this._state || this._to;
    this._to      = s;
    this._progress = 0;
    this._startTs  = null;
  }

  /* ── Internal ──────────────────────────────────────────────────────────── */

  _resize() {
    this.canvas.width  = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this._buildParticles();
  }

  _buildParticles() {
    const W = this.canvas.width, H = this.canvas.height;
    const area = W * H;
    const N = Math.max(24, Math.min(45, Math.floor(area / 16000)));
    this._particles = Array.from({ length: N }, (_, i) => {
      const size  = 10 + Math.floor(Math.random() * 14);  /* 10–23 px */
      const speed = ((24 - size) / 14) * 0.3 + 0.06;      /* larger = slower */
      return {
        x:     Math.random() * W,
        y:     Math.random() * H,
        vx:    (Math.random() - 0.5) * speed,
        vy:    (Math.random() - 0.5) * speed,
        alpha: 0.12 + Math.random() * 0.42,
        size,
        phase: Math.random() * Math.PI * 2,
        idx:   i                                            /* stable sym index */
      };
    });
  }

  _ease(t) {
    /* cubic ease-in-out */
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  _tick(ts) {
    /* Advance transition */
    if (this._progress < 1) {
      if (!this._startTs) this._startTs = ts;
      this._progress = Math.min((ts - this._startTs) / _MU.duration, 1);
      if (this._progress >= 1) {
        this._state = this._to;
        this._from  = this._to;
      }
    }
    this._draw(ts);
    requestAnimationFrame(ts2 => this._tick(ts2));
  }

  _draw(ts) {
    const { canvas, ctx } = this;
    const W  = canvas.width, H = canvas.height;
    const t  = ts * 0.001;
    const ep = this._ease(this._progress);

    const fromC = _MU.colors[this._from] || _MU.colors.hero;
    const toC   = _MU.colors[this._to]   || _MU.colors.hero;

    /* ── Solid background ──────────────────────────────────────────────── */
    ctx.fillStyle = _MU.bg;
    ctx.fillRect(0, 0, W, H);

    /* ── Radial colour bloom (subtle centre glow) ──────────────────────── */
    const bloom = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
    bloom.addColorStop(0,   `rgba(${toC},0.055)`);
    bloom.addColorStop(0.45,`rgba(${toC},0.02)`);
    bloom.addColorStop(1,   'rgba(0,0,0,0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, W, H);

    /* ── Coordinate grid ───────────────────────────────────────────────── */
    ctx.strokeStyle = `rgba(${toC},0.028)`;
    ctx.lineWidth   = 1;
    const g = _MU.gridSpacing;
    for (let x = 0; x < W; x += g) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += g) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    /* ── Watermark primary equation ────────────────────────────────────── */
    this._drawWatermark(ctx, W, H, t, ep, fromC, toC);

    /* ── Drifting symbol particles ─────────────────────────────────────── */
    this._drawParticles(ctx, W, H, t, ep, fromC, toC);
  }

  _drawWatermark(ctx, W, H, t, ep, fromC, toC) {
    const fromWm = _MU.watermarks[this._from] || '';
    const toWm   = _MU.watermarks[this._to]   || '';

    ctx.textAlign    = 'center';
    ctx.textBaseline = 'middle';

    const slow  = 0.5 + 0.5 * Math.sin(t * 0.12);  /* very slow pulse */

    if (ep < 1 && fromWm) {
      const fSize = Math.min(W / (fromWm.length * 0.52 + 1), 170);
      ctx.font        = `900 ${fSize}px JetBrains Mono, monospace`;
      ctx.fillStyle   = `rgba(${fromC},${(0.042 * (1 - ep) * slow).toFixed(4)})`;
      ctx.fillText(fromWm, W * 0.5, H * 0.5);
    }

    if (toWm) {
      const tSize = Math.min(W / (toWm.length * 0.52 + 1), 170);
      ctx.font      = `900 ${tSize}px JetBrains Mono, monospace`;
      ctx.fillStyle = `rgba(${toC},${(0.052 * ep * slow).toFixed(4)})`;
      ctx.fillText(toWm, W * 0.5, H * 0.5);
    }

    ctx.textAlign    = 'left';
    ctx.textBaseline = 'alphabetic';
  }

  _drawParticles(ctx, W, H, t, ep, fromC, toC) {
    const fromSyms = _MU.syms[this._from] || _MU.syms.hero;
    const toSyms   = _MU.syms[this._to]   || _MU.syms.hero;

    this._particles.forEach(p => {
      /* Drift & wrap */
      p.x = (p.x + p.vx + W) % W;
      p.y = (p.y + p.vy + H) % H;

      const pulse = 0.65 + 0.35 * Math.sin(t * 0.7 + p.phase);
      ctx.font = `${p.size}px JetBrains Mono, monospace`;

      /* "From" symbol fades out */
      if (ep < 1) {
        const sym = fromSyms[p.idx % fromSyms.length];
        const a   = p.alpha * pulse * (1 - ep);
        ctx.fillStyle = `rgba(${fromC},${a.toFixed(3)})`;
        ctx.fillText(sym, p.x, p.y);
      }

      /* "To" symbol fades in */
      const sym = toSyms[p.idx % toSyms.length];
      const a   = p.alpha * pulse * ep;
      ctx.fillStyle = `rgba(${toC},${a.toFixed(3)})`;
      ctx.fillText(sym, p.x, p.y);
    });
  }
}

window.MathBg = MathBg;
