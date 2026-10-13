import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FiSliders, FiCpu, FiZap, FiLayout, FiCheck } from 'react-icons/fi';

const ShowcaseBox = styled.div`
  background: #0d0d0d;
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 28px;
  position: relative;
  margin-top: 36px;
  border-radius: 2px;
  transition: all 0.3s ease;

  &:hover {
    border-color: rgba(255, 255, 255, 0.35);
  }

  @media (max-width: 480px) {
    padding: 20px 16px;
  }
`;

const ShowcaseHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

const ShowcaseTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 1px;
  color: #ffffff;
  text-transform: uppercase;
`;

const LivePill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.68rem;
  letter-spacing: 1px;
  color: #a3a3a3;
  background: rgba(255, 255, 255, 0.05);
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.1);

  &::before {
    content: '';
    width: 5px;
    height: 5px;
    background: #ffffff;
    border-radius: 50%;
    box-shadow: 0 0 6px #fff;
  }
`;

const InteractiveControls = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 20px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const ModeBtn = styled.button`
  background: ${({ active }) => (active ? '#ffffff' : 'rgba(255, 255, 255, 0.03)')};
  color: ${({ active }) => (active ? '#080808' : '#a3a3a3')};
  border: 1px solid ${({ active }) => (active ? '#ffffff' : 'rgba(255, 255, 255, 0.1)')};
  padding: 10px 12px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #fff;
    color: ${({ active }) => (active ? '#080808' : '#ffffff')};
  }
`;

const LiveTelemetry = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 12px 16px;
  background: #050505;
  border: 1px solid rgba(255, 255, 255, 0.06);
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  color: #777;
`;

const TelemetryItem = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  span.val {
    color: #f5f5f5;
    font-weight: 600;
  }
`;

const InteractiveFrontEndShowcase = () => {
  const [activeMode, setActiveMode] = useState('editorial');
  const [fps, setFps] = useState(60);

  useEffect(() => {
    // Monitor frame timing
    let frameCount = 0;
    let lastTime = performance.now();
    let animId;

    const loop = (now) => {
      frameCount++;
      if (now - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - lastTime)));
        frameCount = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <ShowcaseBox>
      <ShowcaseHeader>
        <ShowcaseTitle>
          <FiLayout size={15} />
          <span>Front-End Lab • Architecture Réactive</span>
        </ShowcaseTitle>
        <LivePill>REACT 18 • GSAP SCROLLTRIGGER • LENIS</LivePill>
      </ShowcaseHeader>

      <InteractiveControls>
        <ModeBtn
          active={activeMode === 'editorial'}
          onClick={() => setActiveMode('editorial')}
        >
          <FiSliders size={12} />
          <span>Mode Éditorial</span>
        </ModeBtn>

        <ModeBtn
          active={activeMode === 'performance'}
          onClick={() => setActiveMode('performance')}
        >
          <FiZap size={12} />
          <span>Haute Fluidité</span>
        </ModeBtn>

        <ModeBtn
          active={activeMode === 'accessible'}
          onClick={() => setActiveMode('accessible')}
        >
          <FiCheck size={12} />
          <span>Accessibilité WCAG</span>
        </ModeBtn>
      </InteractiveControls>

      <LiveTelemetry>
        <TelemetryItem>
          <span>Moteur :</span>
          <span className="val">React.js + Styled Components</span>
        </TelemetryItem>

        <TelemetryItem>
          <span>Cadence écran :</span>
          <span className="val">{fps} FPS</span>
        </TelemetryItem>

        <TelemetryItem>
          <span>Animation :</span>
          <span className="val">Matérielle (GPU Transform)</span>
        </TelemetryItem>
      </LiveTelemetry>
    </ShowcaseBox>
  );
};

export default InteractiveFrontEndShowcase;
