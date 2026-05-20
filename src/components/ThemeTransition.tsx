import { useEffect, useRef } from 'react';

interface ThemeTransitionProps {
  isAnimating: boolean;
  triggerPosition?: { x: number; y: number } | null;
}

export function ThemeTransition({ isAnimating, triggerPosition }: ThemeTransitionProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAnimating || !triggerPosition) return;

    const overlay = overlayRef.current;
    if (!overlay) return;

    // Create main magic circle
    const circle = document.createElement('div');
    circle.className = 'magic-circle';
    circle.style.left = `${triggerPosition.x}px`;
    circle.style.top = `${triggerPosition.y}px`;
    circle.style.width = '100px';
    circle.style.height = '100px';
    circle.style.background = 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(0,0,0,0.3) 100%)';
    circle.style.transform = 'translate(-50%, -50%)';
    
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.className = 'magic-ripple';
    ripple.style.left = `${triggerPosition.x}px`;
    ripple.style.top = `${triggerPosition.y}px`;
    ripple.style.width = '100px';
    ripple.style.height = '100px';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.color = 'rgba(34, 197, 94, 0.5)';

    // Create sparkles
    const sparkles = [];
    for (let i = 0; i < 12; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'magic-sparkle';
      const angle = (i * 360) / 12;
      const distance = 60;
      const x = triggerPosition.x + Math.cos((angle * Math.PI) / 180) * distance;
      const y = triggerPosition.y + Math.sin((angle * Math.PI) / 180) * distance;
      sparkle.style.left = `${x}px`;
      sparkle.style.top = `${y}px`;
      sparkle.style.background = `hsl(${angle}, 70%, 60%)`;
      sparkle.style.animationDelay = `${i * 0.05}s`;
      sparkle.style.transform = 'translate(-50%, -50%)';
      overlay.appendChild(sparkle);
      sparkles.push(sparkle);
    }

    overlay.appendChild(circle);
    overlay.appendChild(ripple);

    // Cleanup after animation
    const cleanup = () => {
      circle.remove();
      ripple.remove();
      sparkles.forEach(s => s.remove());
    };

    setTimeout(cleanup, 600);
  }, [isAnimating, triggerPosition]);

  if (!isAnimating) return null;

  return <div ref={overlayRef} className="magic-overlay" />;
}
