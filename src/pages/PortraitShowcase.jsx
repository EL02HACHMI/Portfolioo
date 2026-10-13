import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePhotos } from '../common/PhotoContext';
import CardTilt from '../components/CardTilt';
import { FiCamera, FiMaximize2, FiEye, FiSliders, FiCheck } from 'react-icons/fi';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ShowcaseSection = styled.section`
  position: relative;
  background-color: var(--bg-primary, #080808);
  color: var(--text-primary, #f5f5f5);
  padding: 120px 24px;
  border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));

  @media (max-width: 768px) {
    padding: 80px 16px;
  }
`;

const Inner = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 60px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 36px;
  }
`;

const SectionTag = styled.div`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.8rem;
  letter-spacing: 2px;
  color: var(--text-muted, #777);
  text-transform: uppercase;
  margin-bottom: 12px;
`;

const SectionHeading = styled.h2`
  font-family: 'Syne', sans-serif;
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  letter-spacing: -0.5px;
  text-transform: uppercase;
  color: var(--text-primary, #ffffff);
  margin: 0;
`;

const ActionRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`;

const ManagePhotosBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: var(--highlight, #ffffff);
  color: var(--inv-highlight, #080808);
  font-family: 'Roboto Mono', monospace;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  border: 1px solid var(--highlight, #ffffff);
  cursor: pointer;
  border-radius: 2px;
  transition: all 0.3s ease;

  &:hover {
    background: transparent;
    color: var(--text-primary, #ffffff);
  }
`;

// Creative 4-Card Editorial Deck
const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

const CreativeCard = styled.div`
  background: var(--bg-card, #0d0d0d);
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.12));
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  overflow: hidden;

  &:hover {
    border-color: var(--border-highlight, rgba(255, 255, 255, 0.4));
    transform: translateY(-6px);
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: #000000;
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(100%) contrast(108%);
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s ease;
  }

  &:hover img {
    transform: scale(1.05);
    filter: grayscale(10%) contrast(112%);
  }
`;

const CardNumberBadge = styled.div`
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(8px);
  padding: 4px 10px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 1px;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  z-index: 2;
`;

const CardMoodBadge = styled.div`
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(8px);
  padding: 4px 10px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.65rem;
  letter-spacing: 1.5px;
  color: #c4c4c4;
  text-transform: uppercase;
  border: 1px solid rgba(255, 255, 255, 0.15);
  z-index: 2;
`;

const CardDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CardTitle = styled.h4`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-primary, #ffffff);
  margin: 0;
  letter-spacing: 0.5px;
`;

const CardRole = styled.div`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  color: var(--text-muted, #888);
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const CardDescription = styled.p`
  font-family: 'Rubik', sans-serif;
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--text-secondary, #b5b5b5);
  margin: 0;
`;

const TechSpecs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 12px;
  border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
`;

const SpecPill = styled.span`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.65rem;
  color: var(--text-muted, #777);
  background: rgba(255, 255, 255, 0.03);
  padding: 3px 8px;
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
`;

// Lightbox Modal for Full-Screen View
const LightboxOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(20px);
  z-index: 99999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
`;

const LightboxImgWrapper = styled.div`
  max-width: 90vw;
  max-height: 80vh;
  border: 1px solid rgba(255, 255, 255, 0.2);
  overflow: hidden;

  img {
    max-width: 100%;
    max-height: 80vh;
    object-fit: contain;
  }
`;

const LightboxInfo = styled.div`
  margin-top: 20px;
  text-align: center;
  font-family: 'Space Grotesk', sans-serif;
  color: #fff;
  font-size: 1.2rem;
  text-transform: uppercase;
`;

const portraitCardsData = [
  {
    id: 'hero',
    number: 'SHOT 01',
    title: 'Gouttes d’eau',
    mood: 'Intense • Hero',
    slotKey: 'hero',
    role: 'Hero & Gros Plan Cinématique (2.jpg)',
    description: 'Portrait frontal de haute intensité sur fond noir profond, gouttes d’eau sur le front et regard direct.',
    specs: ['Noir & Blanc Pur', 'Contraste Studio', 'Format 4:5', 'Hero Keynote'],
  },
  {
    id: 'car',
    number: 'SHOT 02',
    title: 'Nuit en Voiture',
    mood: 'Nocturne • Urbain',
    slotKey: 'car',
    role: 'Ambiance Urbaine & Lifestyle (1.jpg)',
    description: 'Scène nocturne assis dans la voiture, porte ouverte, veste d’hiver et lumières de gratte-ciels en bokeh.',
    specs: ['Basse Lumière', 'Bokeh Ville', 'Streetwear Noir', 'Atmosphère'],
  },
  {
    id: 'suit',
    number: 'SHOT 03',
    title: 'Costume & Cravate',
    mood: 'Corporate • MIAGE',
    slotKey: 'suit',
    role: 'Exigence Formelle & Business (3.png)',
    description: 'Portrait officiel en costume sombre, chemise blanche et cravate, incarnant la rigueur d’ingénieur.',
    specs: ['Costume Studio', 'Éclairage Clé', 'Format Portrait', 'LinkedIn / CV'],
  },
  {
    id: 'wet',
    number: 'SHOT 04',
    title: 'Regard Artiste',
    mood: 'Éditorial • Style',
    slotKey: 'wet',
    role: 'Portrait Artistique Cheveux Mouillés (4.png)',
    description: 'Gros plan créatif avec texture des cheveux mouillés et éclairage de mode haute couture.',
    specs: ['Clair-Obscur', 'Texture Émotion', 'Esthétique ScrollTide', 'Contraste Fort'],
  },
];

const PortraitShowcase = ({ onOpenStudio }) => {
  const { getPhotoSrc } = usePhotos();
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.portrait-card-item',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <ShowcaseSection id="portraits" ref={containerRef}>
      <Inner>
        <SectionHeader>
          <div>
            <SectionTag>[ 02 // DIRECTION ARTISTIQUE & VISUELS ]</SectionTag>
            <SectionHeading>PORTRAITS FOURNIS & IDENTITÉ</SectionHeading>
          </div>
          <ActionRight>
            <ManagePhotosBtn onClick={onOpenStudio}>
              <FiCamera size={15} />
              <span>Gérer / Importer mes photos</span>
            </ManagePhotosBtn>
          </ActionRight>
        </SectionHeader>

        <CardsGrid>
          {portraitCardsData.map((card) => {
            const src = getPhotoSrc(card.slotKey);
            return (
              <CardTilt key={card.id} maxRotation={3}>
                <CreativeCard className="portrait-card-item">
                  <ImageWrapper onClick={() => setSelectedPhoto({ src, title: card.title, role: card.role })}>
                    <CardNumberBadge>{card.number}</CardNumberBadge>
                    <CardMoodBadge>{card.mood}</CardMoodBadge>
                    <img src={src} alt={card.title} />
                  </ImageWrapper>

                  <CardDetails>
                    <CardTitle>{card.title}</CardTitle>
                    <CardRole>{card.role}</CardRole>
                    <CardDescription>{card.description}</CardDescription>
                  </CardDetails>

                  <TechSpecs>
                    {card.specs.map((spec, sIdx) => (
                      <SpecPill key={sIdx}>{spec}</SpecPill>
                    ))}
                  </TechSpecs>
                </CreativeCard>
              </CardTilt>
            );
          })}
        </CardsGrid>
      </Inner>

      {/* Lightbox Preview */}
      {selectedPhoto && (
        <LightboxOverlay onClick={() => setSelectedPhoto(null)}>
          <LightboxImgWrapper onClick={(e) => e.stopPropagation()}>
            <img src={selectedPhoto.src} alt={selectedPhoto.title} />
          </LightboxImgWrapper>
          <LightboxInfo>
            <div>{selectedPhoto.title}</div>
            <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '4px', fontFamily: 'Roboto Mono' }}>
              {selectedPhoto.role} • Cliquez n'importe où pour fermer
            </div>
          </LightboxInfo>
        </LightboxOverlay>
      )}
    </ShowcaseSection>
  );
};

export default PortraitShowcase;
