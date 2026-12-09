import { useMemo, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

export type MagicTextSegment = {
  text: string;
  className?: string;
  breakAfter?: boolean;
};

export type MagicTextProps = {
  text?: string;
  segments?: MagicTextSegment[];
  className?: string;
};

type MagicWord = {
  text: string;
  className?: string;
  breakAfter?: boolean;
};

type WordProps = {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
};

function Word({
  children,
  progress,
  range,
  className = "",
}: WordProps) {
  const reducedMotion = useReducedMotion();

  const animatedOpacity = useTransform(
    progress,
    range,
    [0, 1]
  );

  return (
    <span
      className={`researchtree-magic-word ${className}`.trim()}
      aria-hidden="true"
    >
      <span className="researchtree-magic-word-dim">
        {children}
      </span>

      <motion.span
        className="researchtree-magic-word-reveal"
        style={{
          opacity: reducedMotion
            ? 1
            : animatedOpacity,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function MagicText({
  text,
  segments,
  className = "",
}: MagicTextProps) {
  const containerRef =
    useRef<HTMLSpanElement | null>(null);

  const words = useMemo<MagicWord[]>(() => {
    const sourceSegments =
      segments && segments.length > 0
        ? segments
        : [{ text: text ?? "" }];

    return sourceSegments.flatMap((segment) => {
      const segmentWords = segment.text
        .trim()
        .split(/\s+/)
        .filter(Boolean);

      return segmentWords.map((word, index) => ({
        text: word,
        className: segment.className,
        breakAfter:
          Boolean(segment.breakAfter) &&
          index === segmentWords.length - 1,
      }));
    });
  }, [segments, text]);

  const accessibleText = useMemo(
    () => words.map((word) => word.text).join(" "),
    [words]
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "start 0.25"],
  });

  return (
    <span
      ref={containerRef}
      className={`researchtree-magic-text ${className}`.trim()}
      aria-label={accessibleText}
    >
      {words.map((word, index) => {
        const wordCount = Math.max(words.length, 1);
        const start = index / wordCount;
        const end = start + 1 / wordCount;

        return (
          <span key={`${word.text}-${index}`}>
            <Word
              progress={scrollYProgress}
              range={[start, end]}
              className={word.className}
            >
              {word.text}
            </Word>

            {word.breakAfter && (
              <br
                className="researchtree-magic-break"
                aria-hidden="true"
              />
            )}
          </span>
        );
      })}
    </span>
  );
}