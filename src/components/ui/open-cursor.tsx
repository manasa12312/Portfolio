"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";

const SPRING = { damping: 30, stiffness: 400, mass: 0.2 };

/** "Open" circle that trails the cursor and stretches along its direction of travel. */
export function OpenCursor({ visible }: { visible: boolean }) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, SPRING);
  const y = useSpring(pointerY, SPRING);
  const velocityX = useVelocity(x);
  const velocityY = useVelocity(y);

  const speed = useTransform(() => Math.hypot(velocityX.get(), velocityY.get()));
  const scaleX = useTransform(speed, [0, 800, 2000], [1, 1.3, 1.6]);
  const scaleY = useTransform(speed, [0, 800, 2000], [1, 0.8, 0.65]);
  const angle = useTransform(() => (Math.atan2(velocityY.get(), velocityX.get()) * 180) / Math.PI);

  // Undo the stretch and rotation so the label stays upright and undistorted.
  const labelRotate = useTransform(angle, (value) => -value);
  const labelScaleX = useTransform(scaleX, (value) => 1 / value);
  const labelScaleY = useTransform(scaleY, (value) => 1 / value);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [pointerX, pointerY]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden [@media(hover:hover)]:block"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0 }}
      transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <motion.div style={{ rotate: angle }}>
        <motion.div
          className="flex size-20 items-center justify-center rounded-full bg-foreground"
          style={{ scaleX, scaleY }}
        >
          <motion.span
            className="text-sm font-medium uppercase tracking-wide text-background"
            style={{ rotate: labelRotate, scaleX: labelScaleX, scaleY: labelScaleY }}
          >
            Flip
          </motion.span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
