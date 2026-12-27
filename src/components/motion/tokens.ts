export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 28,
  mass: 0.8,
};

export const MOTION_VIEWPORT = {
  once: true,
  margin: '-60px',
} as const;
