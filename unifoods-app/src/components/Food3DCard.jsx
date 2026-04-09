import React, { useRef, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Food3DCard = ({ food }) => {
  const { addToCart } = useContext(CartContext);
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.width = container.offsetWidth * window.devicePixelRatio;
    canvas.height = container.offsetHeight * window.devicePixelRatio;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let animId;
    let t = 0;

    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;

    /* Painter's particles */
    const particles = Array.from({ length: 6 }, (_, i) => ({
      angle: (i / 6) * Math.PI * 2,
      speed: 0.008 + i * 0.002,
      rx: W * 0.28,
      ry: H * 0.22,
      radius: 14 + i * 4,
      phase: i * 0.9,
    }));

    const draw = () => {
      t += 0.016;

      /* ── Background ── */
      ctx.clearRect(0, 0, W, H);

      /* Soft radial glow */
      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * 0.55);
      bg.addColorStop(0, 'rgba(255,241,238,1)');
      bg.addColorStop(0.6, 'rgba(255,230,218,0.9)');
      bg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      /* ── Orbit ring ── */
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, 0.38);
      ctx.beginPath();
      ctx.ellipse(0, 0, W * 0.30, W * 0.30, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(212,56,13,0.12)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      /* ── Orbiting food particles ── */
      particles.forEach((p) => {
        const angle = p.angle + t * p.speed * 60;
        const x = cx + Math.cos(angle) * p.rx;
        const y = cy + Math.sin(angle) * p.ry;
        const scale = 0.72 + Math.sin(t * 1.2 + p.phase) * 0.18;
        const r = p.radius * scale;

        /* Shadow */
        const shadow = ctx.createRadialGradient(x, y + r * 0.9, 0, x, y + r * 0.9, r * 1.1);
        shadow.addColorStop(0, 'rgba(15,13,11,0.14)');
        shadow.addColorStop(1, 'rgba(15,13,11,0)');
        ctx.fillStyle = shadow;
        ctx.beginPath();
        ctx.ellipse(x, y + r * 0.85, r * 1.1, r * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();

        /* Sphere gradient */
        const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.05, x, y, r);
        grad.addColorStop(0, '#FBBF24');
        grad.addColorStop(0.45, '#F97316');
        grad.addColorStop(0.85, '#D4380D');
        grad.addColorStop(1, '#7F1D1D');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        /* Specular highlight */
        ctx.fillStyle = 'rgba(255,255,220,0.55)';
        ctx.beginPath();
        ctx.ellipse(x - r * 0.28, y - r * 0.28, r * 0.22, r * 0.15, -0.5, 0, Math.PI * 2);
        ctx.fill();
      });

      /* ── Center plate ── */
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, 0.38);
      ctx.beginPath();
      ctx.arc(0, 0, W * 0.16, 0, Math.PI * 2);
      const plate = ctx.createRadialGradient(0, 0, 0, 0, 0, W * 0.16);
      plate.addColorStop(0, 'rgba(255,255,255,0.90)');
      plate.addColorStop(1, 'rgba(232,230,225,0.50)');
      ctx.fillStyle = plate;
      ctx.fill();
      ctx.strokeStyle = 'rgba(212,56,13,0.20)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div
      onClick={() => addToCart(food)}
      className="relative w-full rounded-2xl overflow-hidden cursor-pointer group"
      style={{
        height: 192,
        border: '1px solid rgba(255,255,255,0.05)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        background: '#0D0B09',
      }}
    >
      {/* Canvas fills background */}
      <div ref={containerRef} className="absolute inset-0 group-hover:scale-105 transition-transform duration-1000 opacity-60" />

      {/* Text overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6">
        <span
          className="px-3 py-1 rounded-full text-[10px] font-black mb-3 uppercase tracking-widest"
          style={{ background: 'rgba(212,56,13,0.20)', color: '#FF7043' }}
        >
          ⭐ Top Rated Choice
        </span>
        <h3
          className="text-lg font-black text-center px-4 leading-tight uppercase tracking-tighter text-white"
          style={{ textShadow: '0 4px 12px rgba(0,0,0,0.8)' }}
        >
          {food.name}
        </h3>
        <p
          className="mt-3 text-xl font-black text-brand tracking-tighter group-hover:scale-110 transition-all font-outline-sm"
        >
          ORDER NOW · ₹{Math.round(food.price)}
        </p>
      </div>
    </div>
  );
};

export default Food3DCard;
