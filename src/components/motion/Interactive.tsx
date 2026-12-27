import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  spotlightColor?: string;
  onClick?: () => void;
}

/**
 * GPU-friendly spotlight + subtle 3D tilt card.
 * Uses MotionValues + useMotionTemplate so mouse movement produces ZERO React re-renders.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  tilt = true,
  spotlightColor = 'rgba(118, 91, 255, 0.16)',
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseXNorm = useMotionValue(0);
  const mouseYNorm = useMotionValue(0);
  const spotX = useMotionValue(-300);
  const spotY = useMotionValue(-300);
  const spotOpacity = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 26, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseYNorm, [-0.5, 0.5], [3.5, -3.5]), springConfig);
  const rotateY = useSpring(useTransform(mouseXNorm, [-0.5, 0.5], [-3.5, 3.5]), springConfig);

  const spotlightBg = useMotionTemplate`radial-gradient(460px circle at ${spotX}px ${spotY}px, ${spotlightColor}, transparent 48%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotX.set(x);
    spotY.set(y);

    if (tilt) {
      mouseXNorm.set(x / rect.width - 0.5);
      mouseYNorm.set(y / rect.height - 0.5);
    }
  };

  const handleMouseEnter = () => {
    spotOpacity.set(1);
  };

  const handleMouseLeave = () => {
    spotOpacity.set(0);
    mouseXNorm.set(0);
    mouseYNorm.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={
        tilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 transition-colors duration-200 dark:border-white/[0.08] dark:bg-[#151D30]/90 ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spotOpacity,
          background: spotlightBg,
        }}
      />

      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: spotOpacity,
          boxShadow: 'inset 0 0 0 1px rgba(118, 91, 255, 0.28)',
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  download?: string;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  ariaLabel?: string;
  disabled?: boolean;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  download,
  type = 'button',
  strength = 0.2,
  ariaLabel,
  disabled,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          download={download}
          aria-label={ariaLabel}
          className={className}
          onClick={onClick}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={className}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
};

export const AnimatedCounter: React.FC<{
  value: number;
  suffix?: string;
  duration?: number;
}> = ({ value, suffix = '', duration = 1.2 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {(value >= 1000 ? displayValue.toLocaleString() : displayValue.toString()) + suffix}
    </span>
  );
};

export const AnimatedGradient: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
    <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_38%,#000_55%,transparent_100%)]" />
    <div className="animate-beam-v absolute top-0 left-[22%] h-40 w-px bg-gradient-to-b from-transparent via-[#765BFF]/40 to-transparent" />
    <div
      className="animate-beam-v absolute top-0 right-[26%] h-48 w-px bg-gradient-to-b from-transparent via-[#24D6B1]/35 to-transparent"
      style={{ animationDelay: '3.5s' }}
    />
    <div className="animate-float-slow absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#765BFF]/14 blur-[96px] dark:bg-[#765BFF]/18" />
    <div className="animate-float-slow-delayed absolute top-1/3 -right-28 h-96 w-96 rounded-full bg-[#24D6B1]/10 blur-[104px] dark:bg-[#24D6B1]/14" />
  </div>
);
