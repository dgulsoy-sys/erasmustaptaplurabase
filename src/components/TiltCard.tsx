import { useRef, useState, type ReactNode, type MouseEvent } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  sheenColor?: string;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
}

/** GPU-accelerated 3D pointer-tilt container with subtle specular sheen */
export function TiltCard({
  children,
  className = '',
  maxTilt = 7,
  sheenColor = 'rgba(0, 212, 255, 0.22)',
  onClick,
  role,
  tabIndex,
  onKeyDown,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{ transform: string; sheenX: number; sheenY: number; active: boolean }>({
    transform: 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
    sheenX: 50,
    sheenY: 50,
    active: false,
  });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotY = (x - 0.5) * maxTilt * 2;
    const rotX = (0.5 - y) * maxTilt * 2;
    setStyle({
      transform: `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(10px)`,
      sheenX: Math.round(x * 100),
      sheenY: Math.round(y * 100),
      active: true,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
      sheenX: 50,
      sheenY: 50,
      active: false,
    });
  };

  return (
    <div className="tilt-stage h-full">
      <div
        ref={ref}
        role={role}
        tabIndex={tabIndex}
        onKeyDown={onKeyDown}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`tilt-surface relative overflow-hidden h-full ${className}`}
        style={{ transform: style.transform }}
      >
        {/* Dynamic specular glare tracking pointer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-10"
          style={{
            opacity: style.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${style.sheenX}% ${style.sheenY}%, ${sheenColor}, transparent 60%)`,
          }}
        />
        {children}
      </div>
    </div>
  );
}
