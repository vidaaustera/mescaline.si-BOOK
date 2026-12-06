import {useEffect, useRef, useState} from 'react';
import {Pause, Play} from 'lucide-react';

export type GenerativeMode = 'phyllotaxis' | 'sleepWave' | 'ribLattice';

interface GenerativeArtCanvasProps {
  mode: GenerativeMode;
  seed: number;
}

function seededRandom(seed: number): () => number {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

export function GenerativeArtCanvas({mode, seed}: GenerativeArtCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsPlaying(!mq.matches);
    const onChange = (event: MediaQueryListEvent) => setIsPlaying(!event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let cancelled = false;

    const renderFrame = (t: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(rect.width, 300);
      const height = Math.max(rect.height, 260);

      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#0a0f0c';
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = 'rgba(220, 238, 226, 0.04)';
      ctx.lineWidth = 1;
      const step = 36;
      for (let x = step; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = step; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const rand = seededRandom(seed);
      const cx = width / 2;
      const cy = height / 2;
      const minDim = Math.min(width, height);

      if (mode === 'phyllotaxis') {
        const total = 260;
        const goldenAngle = Math.PI * (3 - Math.sqrt(5)) + (rand() - 0.5) * 0.008;
        const spread = (minDim * 0.42) / Math.sqrt(total);

        for (let r = 1; r <= 4; r++) {
          ctx.beginPath();
          ctx.arc(cx, cy, (minDim * 0.43 * r) / 4, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(52, 211, 153, 0.14)';
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }

        for (let i = 1; i <= total; i++) {
          const angle = i * goldenAngle + t * 0.08;
          const radius = spread * Math.sqrt(i);
          const x = cx + Math.cos(angle) * radius;
          const y = cy + Math.sin(angle) * radius;
          const progress = i / total;

          ctx.beginPath();
          ctx.arc(x, y, 1.3 + progress * 2.1, 0, Math.PI * 2);
          const alpha = 0.28 + (1 - progress) * 0.65;
          ctx.fillStyle =
            i % 13 === 0
              ? `rgba(245, 158, 11, ${alpha})`
              : i % 5 === 0
                ? `rgba(52, 211, 153, ${alpha})`
                : `rgba(220, 238, 226, ${alpha * 0.6})`;
          ctx.fill();
        }
      } else if (mode === 'sleepWave') {
        const layers = 14;
        const freqBase = 0.012 + rand() * 0.01;
        const phaseOffset = rand() * Math.PI * 2;

        for (let l = 0; l < layers; l++) {
          const ratio = l / (layers - 1);
          const baseY = height * 0.22 + ratio * height * 0.56;
          const amp = (14 + rand() * 14) * Math.sin(ratio * Math.PI);

          ctx.beginPath();
          for (let x = 24; x <= width - 24; x += 3) {
            const nx = (x - 24) / (width - 48);
            const envelope = Math.sin(nx * Math.PI);
            const y =
              baseY +
              Math.sin(x * freqBase + l * 0.45 + phaseOffset + t * 0.9) * amp * envelope +
              Math.cos(x * freqBase * 2.1 - t * 0.45 + l) * (amp * 0.35) * envelope;

            if (x === 24) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }

          ctx.strokeStyle =
            l === 6
              ? 'rgba(245, 158, 11, 0.72)'
              : l % 3 === 0
                ? `rgba(52, 211, 153, ${0.28 + Math.sin(ratio * Math.PI) * 0.58})`
                : `rgba(220, 238, 226, ${0.12 + Math.sin(ratio * Math.PI) * 0.32})`;
          ctx.lineWidth = l % 3 === 0 || l === 6 ? 1.4 : 0.9;
          ctx.stroke();
        }
      } else {
        const ribs = 6 + Math.floor(rand() * 4);
        const rings = 9;
        const maxRadius = minDim * 0.42;

        for (let ring = 1; ring <= rings; ring++) {
          const rRatio = ring / rings;
          const baseR = maxRadius * rRatio;
          ctx.beginPath();

          const steps = 180;
          for (let s = 0; s <= steps; s++) {
            const theta = (s / steps) * Math.PI * 2;
            const notch = Math.cos(ribs * (theta + t * 0.05));
            const r = baseR * (0.86 + 0.14 * notch);
            const x = cx + Math.cos(theta) * r;
            const y = cy + Math.sin(theta) * r;
            if (s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.strokeStyle =
            ring === rings
              ? 'rgba(52, 211, 153, 0.75)'
              : ring === Math.ceil(rings / 2)
                ? 'rgba(245, 158, 11, 0.6)'
                : `rgba(220, 238, 226, ${0.14 + rRatio * 0.25})`;
          ctx.lineWidth = ring === rings || ring === Math.ceil(rings / 2) ? 1.4 : 0.9;
          ctx.stroke();
        }

        for (let k = 0; k < ribs; k++) {
          const theta = (k / ribs) * Math.PI * 2 - t * 0.05;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(theta) * maxRadius * 1.04, cy + Math.sin(theta) * maxRadius * 1.04);
          ctx.strokeStyle = 'rgba(52, 211, 153, 0.24)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      ctx.restore();
    };

    if (!isPlaying) {
      renderFrame(timeRef.current);
      return;
    }

    const tick = () => {
      if (cancelled) return;
      timeRef.current += 0.012;
      renderFrame(timeRef.current);
      animationFrameId = window.requestAnimationFrame(tick);
    };

    animationFrameId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [mode, seed, isPlaying]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        aria-label="Interactive botanical generative geometry preview"
        className="w-full h-[300px] sm:h-[340px] block bg-[#0a0f0c]"
      />
      <button
        type="button"
        onClick={() => setIsPlaying((prev) => !prev)}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Pausar animación' : 'Reproducir animación'}
        className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium bg-[#090c0a]/90 hover:bg-[#141c17] text-neutral-200 border border-[#1d2721] backdrop-blur-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        {isPlaying ? (
          <Pause className="w-3 h-3 text-amber-400" aria-hidden="true" />
        ) : (
          <Play className="w-3 h-3 text-amber-400" aria-hidden="true" />
        )}
        <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
      </button>
    </div>
  );
}
