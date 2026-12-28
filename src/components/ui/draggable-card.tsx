import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { cn } from '@/lib/utils';

export function DraggableCardContainer({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn('[perspective:1200px]', className)}
    >
      {children}
    </div>
  );
}

export function DraggableCardBody({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 20, mass: 0.6 };
  const rotateX = useSpring(
    useTransform(mouseY, [-200, 200], [14, -14]),
    springConfig
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-200, 200], [-14, 14]),
    springConfig
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isDragging) return;
    const { left, top, width, height } =
      cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - (left + width / 2));
    mouseY.set(e.clientY - (top + height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      drag
      dragSnapToOrigin
      dragElastic={0.45}
      dragTransition={{ bounceStiffness: 260, bounceDamping: 22 }}
      onDragStart={() => {
        setIsDragging(true);
        mouseX.set(0);
        mouseY.set(0);
      }}
      onDragEnd={() => setIsDragging(false)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      className={cn(
        'relative w-full max-w-[300px] select-none overflow-hidden rounded-2xl border border-amber-300/20 bg-transparent p-0 shadow-[0_25px_60px_rgba(0,0,0,0.55)] will-change-transform',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
