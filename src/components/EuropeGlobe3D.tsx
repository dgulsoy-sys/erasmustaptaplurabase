import { useEffect, useRef } from 'react';

interface GeoPoint {
  name: string;
  lat: number;
  lon: number;
  color: string;
}

const HUB: GeoPoint = {
  name: 'Ankara · İGMO',
  lat: 39.9,
  lon: 32.85,
  color: '#FFCC00',
};

const DESTINATIONS: GeoPoint[] = [
  { name: 'Roma', lat: 41.9, lon: 12.5, color: '#38BDF8' },
  { name: 'Berlin', lat: 52.5, lon: 13.4, color: '#60A5FA' },
  { name: 'Paris', lat: 48.8, lon: 2.35, color: '#818CF8' },
  { name: 'Madrid', lat: 40.4, lon: -3.7, color: '#0EA5E9' },
  { name: 'Varşova', lat: 52.2, lon: 21.0, color: '#FFCC00' },
  { name: 'Viyana', lat: 48.2, lon: 16.37, color: '#38BDF8' },
  { name: 'Atina', lat: 37.98, lon: 23.72, color: '#93C5FD' },
  { name: 'Lizbon', lat: 38.72, lon: -9.14, color: '#67E8F9' },
  { name: 'Prag', lat: 50.08, lon: 14.44, color: '#60A5FA' },
];

function latLonToVec3(lat: number, lon: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return [
    -Math.sin(phi) * Math.cos(theta),
    Math.cos(phi),
    Math.sin(phi) * Math.sin(theta),
  ];
}

function rotateVec(
  v: [number, number, number],
  rotY: number,
  rotX: number,
): [number, number, number] {
  const [x0, y0, z0] = v;
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = x0 * cosY + z0 * sinY;
  const z1 = -x0 * sinY + z0 * cosY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = y0 * cosX - z1 * sinX;
  const z2 = y0 * sinX + z1 * cosX;
  return [x1, y2, z2];
}

const SPHERE_DOTS: [number, number, number][] = (() => {
  const pts: [number, number, number][] = [];
  const count = 460;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    pts.push([Math.cos(theta) * radius, y, Math.sin(theta) * radius]);
  }
  return pts;
})();

export function EuropeGlobe3D({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let rotY = -2.26;
    let rotX = 0.54;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let t = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      rotY += (e.clientX - lastX) * 0.007;
      rotX = Math.max(-0.4, Math.min(1.15, rotX + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    const hubVec = latLonToVec3(HUB.lat, HUB.lon);
    const cityVecs = DESTINATIONS.map((c) => ({ ...c, vec: latLonToVec3(c.lat, c.lon) }));

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.4;

      ctx.clearRect(0, 0, w, h);
      t += 0.012;
      if (!dragging && !prefersReduced) {
        rotY += Math.sin(t * 0.34) * 0.0018;
      }

      // Sharp electric cobalt rim glow against obsidian black
      const halo = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.38);
      halo.addColorStop(0, 'rgba(0, 102, 255, 0.32)');
      halo.addColorStop(0.55, 'rgba(0, 51, 153, 0.14)');
      halo.addColorStop(1, 'rgba(3, 5, 12, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.38, 0, Math.PI * 2);
      ctx.fill();

      // Deep high-contrast obsidian-sapphire sphere
      const sphereGrad = ctx.createRadialGradient(
        cx - R * 0.3,
        cy - R * 0.34,
        R * 0.06,
        cx,
        cy,
        R,
      );
      sphereGrad.addColorStop(0, 'rgba(0, 136, 255, 0.44)');
      sphereGrad.addColorStop(0.35, 'rgba(0, 51, 153, 0.78)');
      sphereGrad.addColorStop(0.82, 'rgba(5, 10, 28, 0.96)');
      sphereGrad.addColorStop(1, 'rgba(2, 4, 10, 0.99)');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Razor-crisp edge ring
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.52)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Equatorial wireframe orbit
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.2);
      ctx.strokeStyle = 'rgba(255, 204, 0, 0.25)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.ellipse(0, 0, R * 1.24, R * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Depth-shaded sphere matrix dots
      for (let i = 0; i < SPHERE_DOTS.length; i++) {
        const [x, y, z] = rotateVec(SPHERE_DOTS[i], rotY, rotX);
        if (z < -0.15) continue;
        const depth = (z + 1) / 2;
        const px = cx + x * R;
        const py = cy - y * R;
        ctx.fillStyle = `rgba(${Math.round(56 + depth * 120)}, ${Math.round(160 + depth * 85)}, 255, ${0.14 + depth * 0.62})`;
        ctx.beginPath();
        ctx.arc(px, py, 0.8 + depth * 1.25, 0, Math.PI * 2);
        ctx.fill();
      }

      // Latitude grid arcs
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      for (const latDeg of [-30, 0, 30, 60]) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 10) {
          const v = rotateVec(latLonToVec3(latDeg, lon), rotY, rotX);
          if (v[2] < 0) {
            started = false;
            continue;
          }
          const px = cx + v[0] * R;
          const py = cy - v[1] * R;
          if (!started) {
            ctx.moveTo(px, py);
            started = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
      }

      // Hub & Destinations
      const rHub = rotateVec(hubVec, rotY, rotX);
      const hubX = cx + rHub[0] * R;
      const hubY = cy - rHub[1] * R;

      cityVecs.forEach((city, idx) => {
        const rCity = rotateVec(city.vec, rotY, rotX);
        if (rCity[2] < -0.12 && rHub[2] < -0.12) return;
        const cityX = cx + rCity[0] * R;
        const cityY = cy - rCity[1] * R;

        const mx = (hubVec[0] + city.vec[0]) * 0.5;
        const my = (hubVec[1] + city.vec[1]) * 0.5;
        const mz = (hubVec[2] + city.vec[2]) * 0.5;
        const mLen = Math.hypot(mx, my, mz) || 1;
        const lift = 1.24 + (idx % 3) * 0.08;
        const rMid = rotateVec(
          [(mx / mLen) * lift, (my / mLen) * lift, (mz / mLen) * lift],
          rotY,
          rotX,
        );
        const ctrlX = cx + rMid[0] * R;
        const ctrlY = cy - rMid[1] * R;

        const arcGrad = ctx.createLinearGradient(hubX, hubY, cityX, cityY);
        arcGrad.addColorStop(0, 'rgba(255, 204, 0, 0.95)');
        arcGrad.addColorStop(0.55, 'rgba(56, 189, 248, 0.78)');
        arcGrad.addColorStop(1, 'rgba(0, 102, 255, 0.9)');

        ctx.strokeStyle = arcGrad;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        ctx.moveTo(hubX, hubY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, cityX, cityY);
        ctx.stroke();

        if (!prefersReduced) {
          const u = (t * 0.42 + idx * 0.14) % 1;
          const om = 1 - u;
          const bx = om * om * hubX + 2 * om * u * ctrlX + u * u * cityX;
          const by = om * om * hubY + 2 * om * u * ctrlY + u * u * cityY;
          ctx.fillStyle = '#FFFFFF';
          ctx.shadowColor = '#38BDF8';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(bx, by, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        if (rCity[2] > -0.05) {
          ctx.fillStyle = city.color;
          ctx.beginPath();
          ctx.arc(cityX, cityY, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '600 10.5px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(city.name, cityX + 6, cityY + 3.5);
        }
      });

      if (rHub[2] > -0.05) {
        const pulse = prefersReduced ? 1 : 0.92 + Math.sin(t * 3.2) * 0.25;
        ctx.strokeStyle = 'rgba(255, 204, 0, 0.55)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(hubX, hubY, 9 * pulse, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFCC00';
        ctx.shadowColor = '#FFCC00';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(hubX, hubY, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        const label = HUB.name;
        ctx.font = '700 11px "Outfit", sans-serif';
        const tw = ctx.measureText(label).width;
        const lx = hubX + 10;
        const ly = hubY - 12;
        ctx.fillStyle = '#03050C';
        ctx.strokeStyle = '#FFCC00';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(lx, ly, tw + 14, 21, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFCC00';
        ctx.fillText(label, lx + 7, ly + 14.5);
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D Europe mobility connections globe departing from Ankara"
      className={`w-full h-full cursor-grab active:cursor-grabbing touch-none ${className}`}
    />
  );
}
