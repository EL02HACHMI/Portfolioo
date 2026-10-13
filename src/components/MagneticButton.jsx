import React, { useRef, useState, useEffect } from 'react';
import styled from 'styled-components';

const MagneticWrapper = styled.div`
  display: inline-block;
  position: relative;
  transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  will-change: transform;
`;

const MagneticButton = ({ children, strength = 20, className, onClick, ...props }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Disable on touch devices or reduced motion
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (hasTouch || reducedMotion) {
      setIsTouch(true);
    }
  }, []);

  const handleMouseMove = (e) => {
    if (isTouch || !ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);

    setPosition({
      x: (middleX / (width / 2)) * (strength * 0.4),
      y: (middleY / (height / 2)) * (strength * 0.4),
    });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <MagneticWrapper
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: !isTouch ? `translate3d(${position.x}px, ${position.y}px, 0)` : 'none',
      }}
      {...props}
    >
      {children}
    </MagneticWrapper>
  );
};

export default MagneticButton;
