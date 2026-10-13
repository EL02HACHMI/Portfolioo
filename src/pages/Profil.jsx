import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaLinkedin } from 'react-icons/fa';
import { FaSquareGithub } from 'react-icons/fa6';
import { FiArrowDown, FiDownload, FiArrowUpRight } from 'react-icons/fi';
import MyCV from '../images/Abdessamade EL HACHMI Cv.pdf';
import luxeMe from '../images/luxeMe.jpg';
import photo from '../images/photo.jpeg';
import contact1 from '../images/contact1.jpg';
import CartoonMe from '../images/CartoonMe.jpg';
import { scrollToSection } from '../utils/scrollManager';
import { usePhotos } from '../common/PhotoContext';
import InteractiveFrontEndShowcase from '../components/InteractiveFrontEndShowcase';
import MagneticButton from '../components/MagneticButton';

// Register plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SectionWrapper = styled.section`
  position: relative;
  background-color: #080808;
  color: #f5f5f5;
  width: 100%;
  overflow: hidden;
`;

const BackgroundVignette = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(circle at 50% 20%, rgba(255, 255, 255, 0.04) 0%, transparent 70%),
              radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.02) 0%, transparent 60%);
  z-index: 1;
`;

// Hero Container
const HeroContainer = styled.div`
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  padding: 120px 24px 80px;
  max-width: 1400px;
  margin: 0 auto;
  z-index: 2;

  @media (max-width: 768px) {
    padding: 100px 16px 60px;
    min-height: auto;
  }
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  align-items: center;
  gap: 48px;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const HeroTextColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Overline = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.8rem;
  letter-spacing: 2px;
  color: #a3a3a3;
  text-transform: uppercase;

  &::before {
    content: '';
    display: inline-block;
    width: 24px;
    height: 1px;
    background: #ffffff;
  }
`;

const TitleLine = styled.div`
  overflow: hidden;
`;

const MainTitle = styled.h1`
  font-family: 'Syne', 'Space Grotesk', sans-serif;
  font-size: clamp(2.8rem, 6.5vw, 6rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -1.5px;
  text-transform: uppercase;
  color: #ffffff;
  margin: 0;
  cursor: default;
  transition: text-shadow 0.4s ease;

  &:hover {
    text-shadow: 0 0 30px rgba(255, 255, 255, 0.35);
  }

  span.outline {
    color: transparent;
    -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.55);
    display: block;
    transition: color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                -webkit-text-stroke 0.35s ease,
                text-shadow 0.35s ease;

    &:hover {
      color: #ffffff;
      -webkit-text-stroke: 1.5px #ffffff;
      text-shadow: 0 0 35px rgba(255, 255, 255, 0.55);
    }
  }
`;

const Subtitle = styled.p`
  font-family: 'Space Grotesk', 'Rubik', sans-serif;
  font-size: clamp(1.05rem, 1.8vw, 1.35rem);
  font-weight: 400;
  line-height: 1.5;
  color: #c4c4c4;
  max-width: 580px;
  margin: 0;
`;

const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-top: 8px;
`;

const PrimaryCta = styled.button`
  background: #ffffff;
  color: #080808;
  border: 1px solid #ffffff;
  padding: 14px 28px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    background: #080808;
    color: #ffffff;
  }
`;

const SecondaryCta = styled.button`
  background: transparent;
  color: #f5f5f5;
  border: 1px solid rgba(255, 255, 255, 0.25);
  padding: 14px 28px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.85rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    border-color: #ffffff;
    background: rgba(255, 255, 255, 0.05);
  }
`;

const CvLink = styled.a`
  background: transparent;
  color: #a3a3a3;
  padding: 14px 20px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.85rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: color 0.2s;

  &:hover {
    color: #ffffff;
  }
`;

// Hero Portrait Column
const HeroImageWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ImageFrame = styled.div`
  position: relative;
  width: 100%;
  max-width: 440px;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #111111;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    box-shadow: inset 0 0 40px rgba(0, 0, 0, 0.6);
  }
`;

const HeroImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  filter: grayscale(100%) contrast(108%);
  transform: scale(1.05);
  will-change: transform;
`;

const ImageBadge = styled.div`
  position: absolute;
  bottom: 16px;
  left: 16px;
  z-index: 3;
  background: rgba(8, 8, 8, 0.85);
  backdrop-filter: blur(8px);
  padding: 8px 14px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  font-family: 'Roboto Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 1px;
  color: #e5e5e5;
  text-transform: uppercase;
`;

const ScrollIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 48px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 2px;
  color: #666666;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 0.2s;

  &:hover {
    color: #ffffff;
  }

  svg {
    animation: bounceDown 2s infinite;
  }

  @keyframes bounceDown {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(6px); }
  }

  @media (max-width: 768px) {
    margin-top: 32px;
  }
`;

// About Section
const AboutContainer = styled.div`
  padding: 100px 24px 120px;
  max-width: 1400px;
  margin: 0 auto;
  border-top: 1px solid rgba(255, 255, 255, 0.08);

  @media (max-width: 768px) {
    padding: 70px 16px 80px;
  }
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 64px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 40px;
  }
`;

const SectionTag = styled.div`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.8rem;
  letter-spacing: 2px;
  color: #777;
  text-transform: uppercase;
  margin-bottom: 12px;
`;

const SectionHeading = styled.h2`
  font-family: 'Syne', sans-serif;
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 700;
  letter-spacing: -0.5px;
  text-transform: uppercase;
  color: #ffffff;
  margin: 0;
`;

const SectionSub = styled.div`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.8rem;
  color: #a3a3a3;
  letter-spacing: 1px;
  text-align: right;

  @media (max-width: 768px) {
    text-align: left;
  }
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 64px;
  align-items: start;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const SecondaryImageFrame = styled.div`
  position: relative;
  width: 100%;
  max-width: 480px;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #111;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(100%) contrast(110%);
    transition: transform 0.6s ease;
  }

  &:hover img {
    transform: scale(1.03);
  }
`;

const SecondaryImageCaption = styled.div`
  margin-top: 14px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  color: #666;
  letter-spacing: 1px;
  display: flex;
  justify-content: space-between;
`;

const GalleryThumbs = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 14px;
  flex-wrap: wrap;
`;

const GalleryThumbBtn = styled.button`
  background: ${({ active }) => (active ? '#ffffff' : 'rgba(255, 255, 255, 0.04)')};
  color: ${({ active }) => (active ? '#080808' : '#888888')};
  border: 1px solid ${({ active }) => (active ? '#ffffff' : 'rgba(255, 255, 255, 0.12)')};
  padding: 6px 10px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  cursor: pointer;
  border-radius: 2px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #ffffff;
    color: ${({ active }) => (active ? '#080808' : '#ffffff')};
  }
`;

const portraitGallery = [
  {
    id: 'studio',
    label: '01 // Studio UPJV',
    title: 'Portrait Studio & Session Travail',
    meta: 'UPJV AMIENS • DEV',
    slotKey: 'suit',
    primarySrc: '/images/profile/3.png',
    fallbackSrc: photo,
  },
  {
    id: 'gouttes',
    label: '02 // Cinématique',
    title: 'Portrait Gouttes d’eau',
    meta: 'CONTRASTE • HAUTE DÉFINITION',
    slotKey: 'hero',
    primarySrc: '/images/profile/2.jpg',
    fallbackSrc: luxeMe,
  },
  {
    id: 'voiture',
    label: '03 // Nocturne Urbain',
    title: 'Ambiance Nuit en Voiture',
    meta: 'BOKEH URBAIN • FRANCE',
    slotKey: 'car',
    primarySrc: '/images/profile/1.jpg',
    fallbackSrc: contact1,
  },
  {
    id: 'regard',
    label: '04 // Regard Artiste',
    title: 'Portrait Cheveux Mouillés',
    meta: 'ÉDITORIAL • ARTISTIQUE',
    slotKey: 'wet',
    primarySrc: '/images/profile/4.png',
    fallbackSrc: CartoonMe,
  },
];

const AboutContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const EditorialQuote = styled.blockquote`
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(1.2rem, 2vw, 1.6rem);
  font-weight: 400;
  line-height: 1.45;
  color: #ffffff;
  margin: 0;
  padding-left: 20px;
  border-left: 2px solid #ffffff;
`;

const SummaryParagraph = styled.p`
  font-family: 'Rubik', sans-serif;
  font-size: 1.05rem;
  line-height: 1.7;
  color: #a3a3a3;
  margin: 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const StatLabel = styled.div`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 1.5px;
  color: #666;
  text-transform: uppercase;
`;

const StatValue = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.25rem;
  font-weight: 600;
  color: #ffffff;
`;

const SocialList = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding-top: 16px;
`;

const SocialLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(255, 255, 255, 0.02);
  color: #f5f5f5;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 1px;
  text-decoration: none;
  text-transform: uppercase;
  transition: all 0.25s ease;

  &:hover {
    border-color: #fff;
    background: #ffffff;
    color: #080808;
  }
`;

const profileData = {
  summary:
    "Étudiant en Master 2 Data Engineering (MIAGE UPJV), avec des compétences solides en développement web Front-End & Full Stack, conception UX/UI avec Figma, programmation et optimisation algorithmique. Expérience concrète dans la création d'interfaces web réactives, le développement d'applications à haute performance, l'analyse des besoins et la manipulation de données.",
  education: "Master 2 MIAGE – Data Engineering (2025-2026)",
  status: "Recherche de Stage / Alternance / Opportunités",
  languages: "Français (Langue maternelle) • Anglais (Courant) • Arabe (Bilingue)",
};

const Profil = ({ onOpenStudio }) => {
  const { getPhotoSrc } = usePhotos();
  const [activePortraitIdx, setActivePortraitIdx] = useState(0);
  const containerRef = useRef(null);
  const heroImageRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const aboutRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        // Simple instant reveal for accessibility
        gsap.set([titleRef.current, subtitleRef.current, ctaRef.current, heroImageRef.current], {
          opacity: 1,
          y: 0,
        });
        return;
      }

      // Hero Timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-line',
        { yPercent: 110 },
        { yPercent: 0, duration: 1.1, stagger: 0.12, delay: 0.1 }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.9 },
          '-=0.6'
        )
        .fromTo(
          heroImageRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.15, opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', scale: 1.05, opacity: 1, duration: 1.3, ease: 'power2.inOut' },
          '-=0.9'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.5'
        );

      // Hero image parallax on scroll (desktop only)
      if (window.innerWidth > 768) {
        gsap.to(heroImageRef.current, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // About section scroll trigger reveal
      gsap.fromTo(
        '.about-reveal',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <SectionWrapper id="profil" ref={containerRef}>
      <BackgroundVignette />
      <HeroContainer>
        <HeroGrid>
          <HeroTextColumn>
            <Overline className="hero-reveal">01 // PORTFOLIO EDITORIAL</Overline>
            
            <div ref={titleRef}>
              <TitleLine>
                <MainTitle className="hero-line">
                  ABDESSAMADE
                </MainTitle>
              </TitleLine>
              <TitleLine>
                <MainTitle className="hero-line">
                  <span className="outline">
                    EL HACHMI
                  </span>
                </MainTitle>
              </TitleLine>
            </div>

            <Subtitle ref={subtitleRef}>
              Étudiant en Master 2 MIAGE (Data Engineering). Spécialisé en développement web Front-End,
              analyse de données, conception d'applications robustes et design d'interfaces UI/UX sous Figma.
            </Subtitle>

            <ActionRow ref={ctaRef}>
              <MagneticButton strength={25}>
                <PrimaryCta onClick={() => scrollToSection('#projects')}>
                  <span>Explorer les projets</span>
                  <FiArrowUpRight size={16} />
                </PrimaryCta>
              </MagneticButton>

              <MagneticButton strength={20}>
                <SecondaryCta onClick={() => scrollToSection('#contact')}>
                  <span>Me contacter</span>
                </SecondaryCta>
              </MagneticButton>

              <MagneticButton strength={15}>
                <CvLink href={MyCV} download="Abdessamade_EL_HACHMI_CV.pdf">
                  <FiDownload size={14} />
                  <span>Mon CV (PDF)</span>
                </CvLink>
              </MagneticButton>
            </ActionRow>

            <ScrollIndicator onClick={() => scrollToSection('#about')}>
              <FiArrowDown size={14} />
              <span>DÉCOUVRIR LE PARCOURS • SCROLL</span>
            </ScrollIndicator>
          </HeroTextColumn>

          <HeroImageWrapper>
            <ImageFrame>
              <HeroImage
                ref={heroImageRef}
                src={getPhotoSrc('hero')}
                alt="Portrait professionnel de Abdessamade EL HACHMI"
              />
              <ImageBadge>
                A. EL HACHMI • 2024-2025
              </ImageBadge>
            </ImageFrame>
          </HeroImageWrapper>
        </HeroGrid>
      </HeroContainer>

      {/* About storytelling segment */}
      <AboutContainer id="about" ref={aboutRef}>
        <SectionHeader className="about-reveal">
          <div>
            <SectionTag>[ À PROPOS DE MOI ]</SectionTag>
            <SectionHeading>DÉMARCHE & CONVICTIONS</SectionHeading>
          </div>
          <SectionSub>
            MIAGE • MÉTHODES INFORMATIQUES APPLIQUÉES À LA GESTION
          </SectionSub>
        </SectionHeader>

        <AboutGrid>
          <div className="about-reveal">
            <SecondaryImageFrame>
              <img
                key={portraitGallery[activePortraitIdx].id}
                src={getPhotoSrc(portraitGallery[activePortraitIdx].slotKey)}
                alt={portraitGallery[activePortraitIdx].title}
              />
            </SecondaryImageFrame>
            <SecondaryImageCaption>
              <span>{portraitGallery[activePortraitIdx].title}</span>
              <span>{portraitGallery[activePortraitIdx].meta}</span>
            </SecondaryImageCaption>

            <GalleryThumbs>
              {portraitGallery.map((p, idx) => (
                <GalleryThumbBtn
                  key={p.id}
                  active={activePortraitIdx === idx}
                  onClick={() => setActivePortraitIdx(idx)}
                  title={`Afficher ${p.title}`}
                >
                  {p.label}
                </GalleryThumbBtn>
              ))}
            </GalleryThumbs>
          </div>

          <AboutContent>
            <EditorialQuote className="about-reveal">
              "Bâtir des architectures logicielles fiables où la précision du code soutient une expérience utilisateur épurée et sans compromis."
            </EditorialQuote>

            <SummaryParagraph className="about-reveal">
              {profileData.summary}
            </SummaryParagraph>

            <StatsGrid className="about-reveal">
              <StatItem>
                <StatLabel>Formation</StatLabel>
                <StatValue>{profileData.education}</StatValue>
              </StatItem>
              <StatItem>
                <StatLabel>Statut</StatLabel>
                <StatValue>{profileData.status}</StatValue>
              </StatItem>
              <StatItem>
                <StatLabel>Langues parlées</StatLabel>
                <StatValue style={{ fontSize: '0.95rem', fontWeight: 500 }}>
                  {profileData.languages}
                </StatValue>
              </StatItem>
              <StatItem>
                <StatLabel>Spécialisation</StatLabel>
                <StatValue>Web Front & Full-Stack</StatValue>
              </StatItem>
            </StatsGrid>

            <SocialList className="about-reveal">
              <SocialLink
                href="https://www.linkedin.com/in/abdessamade-el-hachmi/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin size={16} />
                <span>LinkedIn</span>
              </SocialLink>
              <SocialLink
                href="https://github.com/EL02HACHMI"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaSquareGithub size={16} />
                <span>GitHub</span>
              </SocialLink>
            </SocialList>

            <div className="about-reveal">
              <InteractiveFrontEndShowcase />
            </div>
          </AboutContent>
        </AboutGrid>
      </AboutContainer>
    </SectionWrapper>
  );
};

export default Profil;
