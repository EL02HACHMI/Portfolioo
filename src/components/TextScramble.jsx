import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const ScrambleWrapper = styled.span`
  display: inline-block;
  font-family: inherit;
  will-change: contents;
`;

const GLYPHS = '!<>-_\\/[]{}—=+*^?#________01';

const TextScramble = ({ text, className, triggerOnHover = true, duration = 1200 }) => {
  const [displayText, setDisplayText] = useState(text);
  const elementRef = useRef(null);
  const frameRef = useRef(null);

  const startScramble = () => {
    let iteration = 0;
    const totalFrames = Math.floor(duration / 25);

    if (frameRef.current) clearInterval(frameRef.current);

    frameRef.current = setInterval(() => {
      setDisplayText(() => {
        return text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < (iteration / totalFrames) * text.length) {
              return text[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('');
      });

      iteration++;
      if (iteration > totalFrames) {
        clearInterval(frameRef.current);
        setDisplayText(text);
      }
    }, 25);
  };

  useEffect(() => {
    // Initial scramble on mount
    startScramble();
    return () => {
      if (frameRef.current) clearInterval(frameRef.current);
    };
  }, [text]);

  return (
    <ScrambleWrapper
      ref={elementRef}
      className={className}
      onMouseEnter={triggerOnHover ? startScramble : undefined}
    >
      {displayText}
    </ScrambleWrapper>
  );
};

export default TextScramble;
