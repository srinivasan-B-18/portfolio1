
"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

const CustomCursor = () => {
  const [hoverType, setHoverType] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, {
    stiffness: 120,
    damping: 18,
    mass: 0.5,
  });

  const springY = useSpring(mouseY, {
    stiffness: 120,
    damping: 18,
    mass: 0.5,
  });

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleHover = (e) => {
      const target = e.target;

      if (target instanceof Element) {
        setHoverType(
          !!target.closest("a, button, [role='button']")
        );
      }
    };

    window.addEventListener("pointermove", moveCursor);
    document.addEventListener("pointerover", handleHover);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      document.removeEventListener("pointerover", handleHover);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[99999] pointer-events-none hidden md:flex items-center justify-center"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      {/* Main Cursor */}
      <motion.div
        className="relative flex items-center justify-center rounded-full"
        animate={{
          width: hoverType ? 110 : 12,
          height: hoverType ? 110 : 12,
          backgroundColor: "#A3E635",
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 18,
        }}
      >
        {/* Cursor Text */}
        <motion.span
          animate={{
            opacity: hoverType ? 1 : 0,
            scale: hoverType ? 1 : 0,
            rotate: hoverType ? 0 : -20,
          }}
          transition={{ duration: 0.3 }}
          className="text-[10px] font-bold tracking-widest uppercase text-black"
        >
          {hoverType ? "VIEW" : ""}
        </motion.span>

        {/* Rotating Border */}
        <motion.div
          className="absolute -inset-2 rounded-full border border-lime-400"
          animate={{
            rotate: hoverType ? 360 : 0,
            scale: hoverType ? [1, 1.12, 1] : 1,
            opacity: hoverType ? 1 : 0,
          }}
          transition={{
            rotate: {
              duration: 5,
              repeat: hoverType ? Infinity : 0,
              ease: "linear",
            },
            scale: {
              duration: 2,
              repeat: hoverType ? Infinity : 0,
            },
            opacity: {
              duration: 0.2,
            },
          }}
        />
      </motion.div>

      {/* Outer Ring */}
      <motion.div
        className="absolute rounded-full border border-lime-400/70"
        animate={{
          width: hoverType ? 135 : 25,
          height: hoverType ? 135 : 25,
          opacity: hoverType ? 0.8 : 0.4,
          rotate: hoverType ? 180 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 20,
        }}
      />
    </motion.div>
  );
};

export default CustomCursor;
