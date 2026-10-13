import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const CursorDot = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 8px;
  height: 8px;
  background-color: #ffffff;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  mix-blend-mode: difference;
  transition: opacity 0.3s ease, transform 0.1s ease;
  opacity: ${({ visible }) => (visible ? 1 : 0)};

  @media (max-width: 900px) {
    display: none;
  }
`;

const CursorFollower = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: ${({ hovered }) => (hovered ? '56px' : '32px')};
  height: ${({ hovered }) => (hovered ? '56px' : '32px')};
  border: 1px solid rgba(255, 255, 255, 0.45);
  background: ${({ hovered }) => (hovered ? 'rgba(255, 255, 255, 0.08)' : 'transparent')};
  border-radius: 50%;
  pointer-events: none;
  z-index: 9998;
  transform: translate(-50%, -50%);
  transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              height 0.3s cubic-bezier(0.16, 1, 0.3, 1),
              background 0.3s ease,
              border-color 0.3s ease,
              opacity 0.3s ease;
  backdrop-filter: ${({ hovered }) => (hovered ? 'invert(15%)' : 'none')};
  opacity: ${({ visible }) => (visible ? 1 : 0)};

  @media (max-width: 900px) {
    display: none;
  }
`;

const CustomCursor = () => {
  const dotRef = useRef(null);
  const followerRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Disable on touch devices or reduced motion
    const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (hasTouch || prefersReducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let followerX = -100;
    let followerY = -100;
    let animationFrameId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    const render = () => {
      // Linear interpolation (lerp) for ultra-smooth fluid trailing
      followerX += (mouseX - followerX) * 0.16;
      followerY += (mouseY - followerY) * 0.16;

      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    const checkHoverables = (e) => {
      const target = e.target;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[data-cursor="hover"]') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('article')
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', checkHoverables, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', checkHoverables);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [visible]);

  return (
    <>
      <CursorDot ref={dotRef} visible={visible} />
      <CursorFollower ref={followerRef} visible={visible} hovered={hovered} />
    </>
  );
};

export default CustomCursor;
