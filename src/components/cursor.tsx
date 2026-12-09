import {
  AnimatePresence,
  motion,
  useMotionValue,
} from "framer-motion";

import type {
  Transition,
  Variants,
} from "framer-motion";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import type { ReactNode } from "react";

type CursorProps = {
  attachToParent?: boolean;
  children: ReactNode;
  className?: string;
  variants?: Variants;
  transition?: Transition;
};

const defaultVariants: Variants = {
  initial: {
    scale: 0.3,
    opacity: 0,
  },
  animate: {
    scale: 1,
    opacity: 1,
  },
  exit: {
    scale: 0.3,
    opacity: 0,
  },
};

const defaultTransition: Transition = {
  duration: 0.15,
  ease: "easeOut",
};

export function Cursor({
  attachToParent = false,
  children,
  className = "",
  variants = defaultVariants,
  transition = defaultTransition,
}: CursorProps) {
  const markerRef =
    useRef<HTMLSpanElement | null>(null);

  const [isVisible, setIsVisible] =
    useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  useEffect(() => {
    const showCursor = () => {
      setIsVisible(true);
    };

    const hideCursor = () => {
      setIsVisible(false);
    };

    if (attachToParent) {
      const parent =
        markerRef.current?.parentElement;

      if (!parent) return;

      const moveCursor = (
        event: MouseEvent
      ) => {
        const bounds =
          parent.getBoundingClientRect();

        cursorX.set(
          event.clientX - bounds.left
        );

        cursorY.set(
          event.clientY - bounds.top
        );

        setIsVisible(true);
      };

      parent.addEventListener(
        "mousemove",
        moveCursor
      );

      parent.addEventListener(
        "mouseenter",
        showCursor
      );

      parent.addEventListener(
        "mouseleave",
        hideCursor
      );

      return () => {
        parent.removeEventListener(
          "mousemove",
          moveCursor
        );

        parent.removeEventListener(
          "mouseenter",
          showCursor
        );

        parent.removeEventListener(
          "mouseleave",
          hideCursor
        );
      };
    }

    const moveWindowCursor = (
      event: MouseEvent
    ) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setIsVisible(true);
    };

    window.addEventListener(
      "mousemove",
      moveWindowCursor
    );

    window.addEventListener(
      "blur",
      hideCursor
    );

    document.documentElement.addEventListener(
      "mouseleave",
      hideCursor
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        moveWindowCursor
      );

      window.removeEventListener(
        "blur",
        hideCursor
      );

      document.documentElement.removeEventListener(
        "mouseleave",
        hideCursor
      );
    };
  }, [
    attachToParent,
    cursorX,
    cursorY,
  ]);

  return (
    <>
      <span
        ref={markerRef}
        aria-hidden="true"
        style={{ display: "none" }}
      />

      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="custom-cursor"
            className={className}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={variants}
            transition={transition}
            style={{
              position: attachToParent
                ? "absolute"
                : "fixed",
              top: 0,
              left: 0,
              x: cursorX,
              y: cursorY,
              pointerEvents: "none",
            }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}