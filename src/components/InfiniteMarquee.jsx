import React from 'react';
import styled, { keyframes } from 'styled-components';

const scroll = keyframes`
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
`;

const MarqueeContainer = styled.div`
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
  background: #050505;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding: 18px 0;
  position: relative;
  user-select: none;
`;

const MarqueeTrack = styled.div`
  display: inline-flex;
  width: max-content;
  animation: ${scroll} 28s linear infinite;

  &:hover {
    animation-play-state: paused;
  }
`;

const MarqueeItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 20px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(0.95rem, 1.4vw, 1.25rem);
  font-weight: 700;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: #a3a3a3;
  padding: 0 20px;

  span.dot {
    width: 6px;
    height: 6px;
    background: #ffffff;
    border-radius: 50%;
    opacity: 0.6;
  }

  span.highlight {
    color: #ffffff;
  }
`;

const defaultItems = [
  'REACT.JS & FRONT-END',
  'C# / .NET CLEAN ARCHITECTURE',
  'INTELLIGENCE ARTIFICIELLE & AGENTS',
  'PYTHON & MÉTAHEURISTIQUES',
  'FIGMA & DESIGN UI/UX',
  'MASTER 2 INFORMATIQUE UPJV',
  'GSAP & SCROLL ANIMATIONS',
  'MYSQL & ARCHITECTURE SI',
];

const InfiniteMarquee = ({ items = defaultItems }) => {
  // Duplicate array so it can loop seamlessly
  const doubled = [...items, ...items, ...items];

  return (
    <MarqueeContainer aria-hidden="true">
      <MarqueeTrack>
        {doubled.map((item, index) => (
          <MarqueeItem key={index}>
            <span className={index % 2 === 0 ? 'highlight' : ''}>{item}</span>
            <span className="dot" />
          </MarqueeItem>
        ))}
      </MarqueeTrack>
    </MarqueeContainer>
  );
};

export default InfiniteMarquee;
