import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  reducedMotion?: boolean;
}

export const BlurText: React.FC<BlurTextProps> = ({
  text,
  className = '',
  delay = 0,
  reducedMotion = false,
}) => {
  const words = text.split(' ');

  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ filter: 'blur(12px)', opacity: 0, y: 18 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: delay + idx * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block will-change-[transform,filter,opacity]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

interface DecryptedTextProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&*+';

export const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  className = '',
  triggerOnHover = true,
}) => {
  const [display, setDisplay] = useState(text);
  const [animating, setAnimating] = useState(false);

  const runScramble = () => {
    if (animating) return;
    setAnimating(true);
    let iteration = 0;

    const timer = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      iteration += 0.55;
      if (iteration >= text.length) {
        clearInterval(timer);
        setDisplay(text);
        setAnimating(false);
      }
    }, 24);
  };

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  return (
    <span
      onMouseEnter={triggerOnHover ? runScramble : undefined}
      className={className}
    >
      {display}
    </span>
  );
};
