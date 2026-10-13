import React, { useRef, useState, useEffect } from 'react';
import styled from 'styled-components';

const TiltWrapper = styled.div`
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.2s cubic-bezier(0.25, 1, 0.5, 1);
  will-change: transform;
`;

const GlareOverlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(
    circle at ${({ x, y }) => `${x}% ${y}%`},
    rgba(255, 255, 255, 0.12) 0%,
    rgba(255, 255, 255, 0) 60%
  );
  opacity: ${({ active }) => (active ? 1 : 0)};
  transition: opacity 0.3s ease;
  z-index: 4;
  border-radius: inherit;
`;

const CardTilt = ({ children, maxRotation = 6, className, ...props }) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('');
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (hasTouch || reducedMotion) setIsTouch(true);
  }, []);

  const handleMouseMove = (e) => {
    if (isTouch || !cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;

    const rotateX = (0.5 - y) * maxRotation * 2;
    const rotateY = (x - 0.5) * maxRotation * 2;

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`);
    setGlare({ x: x * 100, y: y * 100, active: true });
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlare((prev) => ({ ...prev, active: false }));
  };

  return (
    <TiltWrapper
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: !isTouch ? transform : 'none' }}
      {...props}
    >
      <GlareOverlay x={glare.x} y={glare.y} active={glare.active} />
      {children}
    </TiltWrapper>
  );
};

export default CardTilt;
