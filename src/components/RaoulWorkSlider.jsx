import React, { useState, useEffect, useRef, useCallback } from 'react';
import styled from 'styled-components';
import gsap from 'gsap';
import { FaGithub } from 'react-icons/fa';
import { FiArrowUpRight, FiArrowLeft, FiArrowRight, FiX, FiCheck, FiGrid } from 'react-icons/fi';
import Illumi from '../images/Illumi.jpg';
import RUNNIN from '../images/RUNNIN.jpg';
import lol from '../images/lol.jpg';
import contact1 from '../images/contact1.jpg';
import photo from '../images/photo.jpeg';

const SliderWrapper = styled.div`
  position: relative;
  width: 100%;
  min-height: 820px;
  background: var(--bg-card, #0a0a0a);
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.12));
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 60px 60px 40px;
  user-select: none;

  @media (max-width: 900px) {
    padding: 30px 20px 24px;
    min-height: 720px;
  }
`;

// Organic Raoul-Gaillard style background ambient SVG blob
const AmbientBlob = styled.div`
  position: absolute;
  top: 50%;
  right: 15%;
  transform: translate(50%, -50%);
  width: 650px;
  height: 650px;
  pointer-events: none;
  z-index: 1;
  opacity: 0.12;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);

  svg {
    width: 100%;
    height: 100%;
    fill: var(--highlight, #ffffff);
  }

  @media (max-width: 900px) {
    width: 380px;
    height: 380px;
    right: 50%;
  }
`;

const TopMetaBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 5;
  border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
  padding-bottom: 20px;
`;

const SliderIndex = styled.div`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--text-primary, #ffffff);

  span.total {
    color: var(--text-muted, #666);
    font-size: 0.85rem;
    font-weight: 400;
    margin-left: 6px;
  }
`;

const ContextTag = styled.div`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 1.5px;
  color: var(--text-muted, #888);
  text-transform: uppercase;
`;

const ViewSwitchBtn = styled.button`
  background: transparent;
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.2));
  color: var(--text-primary, #ffffff);
  padding: 6px 12px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  border-radius: 2px;
  transition: all 0.2s;

  &:hover {
    border-color: var(--highlight);
    background: var(--highlight);
    color: var(--inv-highlight);
  }
`;

const SlideMainContent = styled.div`
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  gap: 60px;
  margin: 40px 0;
  z-index: 5;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 30px;
    margin: 20px 0;
  }
`;

const SlideTextColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

const ProjectRolePill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  color: var(--text-muted, #999);
  letter-spacing: 1.5px;
  text-transform: uppercase;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--highlight, #fff);
    border-radius: 50%;
  }
`;

const DisplayTitle = styled.h3`
  font-family: 'Syne', sans-serif;
  font-size: clamp(2.4rem, 4.5vw, 4.2rem);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -1px;
  text-transform: uppercase;
  color: var(--text-primary, #ffffff);
  margin: 0;
  overflow: hidden;

  span.line {
    display: block;
  }
`;

const SlideDescription = styled.p`
  font-family: 'Rubik', sans-serif;
  font-size: 1.05rem;
  line-height: 1.65;
  color: var(--text-secondary, #b8b8b8);
  margin: 0;
  max-width: 580px;
`;

const MetaList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  padding: 16px 0;
  border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
  border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
`;

const MetaItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const MetaLabel = styled.span`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.68rem;
  color: var(--text-muted, #777);
  letter-spacing: 1px;
  text-transform: uppercase;
`;

const MetaVal = styled.span`
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-primary, #ffffff);
`;

const ActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`;

const CaseStudyBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 26px;
  background: var(--highlight, #ffffff);
  color: var(--inv-highlight, #080808);
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  border: 1px solid var(--highlight, #ffffff);
  cursor: pointer;
  border-radius: 2px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    background: transparent;
    color: var(--text-primary, #ffffff);
    transform: translateY(-2px);
  }
`;

const GithubLinkBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 20px;
  background: transparent;
  color: var(--text-primary, #ffffff);
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.2));
  font-family: 'Roboto Mono', monospace;
  font-size: 0.78rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-decoration: none;
  border-radius: 2px;
  transition: all 0.25s ease;

  &:hover {
    border-color: var(--highlight);
    background: rgba(255, 255, 255, 0.05);
  }
`;

// Floating Parallax Mockup Frame
const SlideVisualColumn = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const FloatingVisualWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 520px;
  aspect-ratio: 16 / 11;
  background: #000;
  border: 1px solid var(--border-highlight, rgba(255, 255, 255, 0.25));
  overflow: hidden;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7);
  transform-style: preserve-3d;
  transition: transform 0.2s cubic-bezier(0.2, 1, 0.3, 1);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(100%) contrast(108%);
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s ease;
  }

  &:hover img {
    transform: scale(1.05);
    filter: grayscale(15%) contrast(115%);
  }
`;

const FloatingBadge = styled.div`
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 3;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(8px);
  padding: 5px 12px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.68rem;
  letter-spacing: 1.5px;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-transform: uppercase;
`;

// Bottom Raoul Gaillard Slider Controls
const SliderBottomBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 5;
  padding-top: 24px;
  border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
  gap: 20px;
  flex-wrap: wrap;
`;

const SliderRail = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const RailStep = styled.button`
  background: transparent;
  border: none;
  padding: 6px 0;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: ${({ active }) => (active ? '70px' : '36px')};
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  span.label {
    font-family: 'Roboto Mono', monospace;
    font-size: 0.7rem;
    color: ${({ active }) => (active ? 'var(--highlight, #fff)' : 'var(--text-muted, #555)')};
    text-align: left;
  }

  span.bar {
    width: 100%;
    height: 2px;
    background: ${({ active }) => (active ? 'var(--highlight, #fff)' : 'var(--border-subtle, rgba(255, 255, 255, 0.2))')};
    transition: background 0.3s ease;
  }
`;

const NavArrows = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const ArrowBtn = styled.button`
  width: 44px;
  height: 44px;
  background: transparent;
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.2));
  color: var(--text-primary, #ffffff);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  cursor: pointer;
  border-radius: 50%;
  transition: all 0.25s ease;

  &:hover {
    border-color: var(--highlight);
    background: var(--highlight);
    color: var(--inv-highlight);
    transform: scale(1.05);
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
`;

// Raoul Gaillard Case Study Drawer
const DrawerBackdrop = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(16px);
  z-index: 10000;
  display: flex;
  justify-content: flex-end;
  opacity: ${({ open }) => (open ? 1 : 0)};
  visibility: ${({ open }) => (open ? 'visible' : 'hidden')};
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
`;

const DrawerContent = styled.div`
  width: 100%;
  max-width: 680px;
  height: 100%;
  background: var(--bg-card, #0f0f0f);
  color: var(--text-primary, #ffffff);
  border-left: 1px solid var(--border-highlight, rgba(255, 255, 255, 0.2));
  padding: 48px 40px;
  overflow-y: auto;
  position: relative;
  transform: ${({ open }) => (open ? 'translateX(0)' : 'translateX(100%)')};
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (max-width: 640px) {
    padding: 30px 20px;
  }
`;

const DrawerClose = styled.button`
  position: absolute;
  top: 24px;
  right: 24px;
  background: transparent;
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.2));
  color: var(--text-primary, #fff);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: var(--highlight, #fff);
    color: var(--inv-highlight, #000);
  }
`;

const DrawerSection = styled.div`
  margin-bottom: 32px;
`;

const DrawerTitle = styled.h2`
  font-family: 'Syne', sans-serif;
  font-size: clamp(1.8rem, 3vw, 2.6rem);
  font-weight: 800;
  text-transform: uppercase;
  margin: 0 0 8px 0;
  color: var(--text-primary, #ffffff);
`;

const DrawerSub = styled.div`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.8rem;
  letter-spacing: 1.5px;
  color: var(--text-muted, #888);
  margin-bottom: 24px;
  text-transform: uppercase;
`;

const DrawerImage = styled.div`
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #000;
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
  margin-bottom: 24px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const DeliverableList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const DeliverableLi = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-family: 'Rubik', sans-serif;
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-secondary, #b8b8b8);

  svg {
    color: var(--highlight, #ffffff);
    margin-top: 5px;
    flex-shrink: 0;
  }
`;

const TechTagsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
`;

const TechTagItem = styled.span`
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.12));
  padding: 5px 12px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  color: var(--text-muted, #a3a3a3);
  border-radius: 2px;
`;

// Projects Data
const projectsData = [
  {
    id: 'soutenances',
    index: '01',
    title: 'Digitalisation des Soutenances',
    context: 'UPJV Amiens • Projet SI',
    role: 'Lead Front-End & Architecture C#',
    period: '2024 – 2025',
    tag: '★ PROJET PHARE DU CV',
    description:
      'Application web complète conçue pour digitaliser l’intégralité du workflow des soutenances universitaires, remplaçant les formulaires papier et classeurs Excel par une architecture moderne, fluide et sécurisée.',
    deliverables: [
      'Conception UX/UI complète sous Figma avec prototypage interactif et design system monochrome.',
      'Modélisation logicielle rigoureuse (Diagrammes de classes, séquences et cas d’utilisation UML).',
      'Développement Front-End modulaire avec React.js (composants réutilisables, formulaires dynamiques).',
      'Back-End C#/.NET architecturé selon les stricts principes de la Clean Architecture.',
      'Conception de la base de données relationnelle MySQL et gestion granulaire des rôles (Admin, Évaluateur, Responsable UE, Étudiant).',
      'Méthodologie Agile Scrum avec réunions hebdomadaires d’analyse du besoin et revues de code sous Git.',
    ],
    techs: ['React.js', 'C# / .NET', 'MySQL', 'Clean Architecture', 'Figma', 'UML', 'Git', 'Agile'],
    githubLink: 'https://github.com/EL02HACHMI',
    img: contact1,
  },
  {
    id: 'duplix',
    index: '02',
    title: 'Web Front-End & UI/UX',
    context: 'Duplix France • Entreprise',
    role: 'Développeur Front-End & Designer',
    period: '2025',
    tag: 'EXPÉRIENCE ENTREPRISE 2025',
    description:
      'Refonte globale de la plateforme web de Duplix France avec intégration Front-End avancée sous React.js, HTML5, CSS3 et Bootstrap. Développement d’un catalogue de composants réutilisables à haute maintenabilité.',
    deliverables: [
      'Refonte graphique et intégration Front-End complète avec React.js, CSS3 et Bootstrap.',
      'Conception de maquettes interactives sous Figma et optimisation des parcours de conversion.',
      'Amélioration drastique des performances de rendu et d’accessibilité responsive.',
      'Travail collaboratif en équipe Agile : itérations, stand-ups et revues de code régulières.',
    ],
    techs: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Figma', 'Agile / Scrum'],
    githubLink: 'https://github.com/EL02HACHMI',
    img: photo,
  },
  {
    id: 'eproad',
    index: '03',
    title: 'Analyse Algorithmique & Data',
    context: 'Lab EPROAD France • Recherche',
    role: 'Développeur & Analyste Data',
    period: '2024',
    tag: 'RECHERCHE & INGÉNIERIE DATA',
    description:
      'Conception et développement en Python d’un algorithme d’optimisation multi-objectif combinatoire pour la recherche académique, exploitant des métaheuristiques hybrides avancées.',
    deliverables: [
      'Conception mathématique et implémentation Python d’un modèle d’optimisation multi-objectif.',
      'Hybridation d’algorithmes bio-inspirés : Knapsack, Grey Wolf Optimizer (GWO) et recherche locale 2-opt.',
      'Benchmarking intensif de performance, convergence et optimisation des jeux de données.',
      'Application concrète des méthodes d’intelligence computationnelle à des problématiques Data.',
    ],
    techs: ['Python', 'Optimisation', 'Métaheuristiques (GWO, 2-opt)', 'Data Science', 'Analyse de complexité'],
    githubLink: 'https://github.com/EL02HACHMI',
    img: RUNNIN,
  },
  {
    id: 'illumi',
    index: '04',
    title: 'Illumi E-Commerce',
    context: 'Projet Personnel Front-End',
    role: 'Développeur UI React.js',
    period: '2024',
    tag: 'E-COMMERCE & DESIGN SYSTEM',
    description:
      'Boutique en ligne épurée pensée pour valoriser des collections de produits avec une expérience utilisateur immersive, une fluidité de micro-interactions et une navigation intuitive.',
    deliverables: [
      'Interface catalogue moderne avec pagination fluide et panier réactif temps réel.',
      'Architecture en composants modulaires stylisés avec styled-components.',
      'Expérience mobile-first fluide avec transitions douces.',
    ],
    techs: ['React.js', 'Styled Components', 'JavaScript ES6+', 'Responsive Design'],
    githubLink: 'https://github.com/EL02HACHMI/E-commerce-Website',
    img: Illumi,
  },
  {
    id: 'runnin',
    index: '05',
    title: 'RUNNIN Unity 2D',
    context: 'Jeu Vidéo Multijoueur',
    role: 'Programmeur C# & Gameplay',
    period: '2023 – 2024',
    tag: 'UNITY 2D & MULTIJOUEUR',
    description:
      'Jeu de plateforme 2D multijoueur développé sous moteur Unity, exploitant les boucles de rendu temps réel, la physique 2D avancée et la logique de synchronisation.',
    deliverables: [
      'Implémentation du moteur physique 2D et détection précise des collisions.',
      'Programmation orientée objet en C# pour la gestion des entités et des états de jeu.',
      'Gestion dynamique de la caméra cinématique et des boucles d’animation.',
    ],
    techs: ['Unity 2D', 'C# Scripting', 'Multiplayer Logic', 'Physics Engine', 'Game Design'],
    githubLink: 'https://github.com/EL02HACHMI/RUNNIN',
    img: RUNNIN,
  },
  {
    id: 'lol',
    index: '06',
    title: 'Champion Préféré LoL',
    context: 'Web App Gaming & Data',
    role: 'Développeur Frontend API',
    period: '2023',
    tag: 'EXPLORATEUR DATA JAVASCRIPT',
    description:
      'Application web explorant l’univers League of Legends avec plus de 120 fiches statistiques de champions, filtres asynchrones et manipulation dynamique du DOM.',
    deliverables: [
      'Chargement asynchrone des données et gestion réactive du DOM en pur JavaScript.',
      'Filtres interactifs par rôles et caractéristiques de gameplay.',
      'Mise en page éditoriale valorisant les visuels officiels.',
    ],
    techs: ['JavaScript ES6', 'HTML5 / CSS3', 'DOM Dynamic Manipulation', 'UI Responsive'],
    githubLink: 'https://github.com/EL02HACHMI/Favorite-Champ',
    img: lol,
  },
];

const RaoulWorkSlider = ({ onToggleGridView }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const visualRef = useRef(null);
  const blobRef = useRef(null);

  const currentProject = projectsData[currentIdx];

  const nextSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev + 1) % projectsData.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev - 1 + projectsData.length) % projectsData.length);
  }, []);

  // Keyboard navigation (ArrowLeft, ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (drawerOpen) return;
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen, nextSlide, prevSlide]);

  // Mouse Parallax on visual
  const handleMouseMove = (e) => {
    if (!visualRef.current) return;
    const { left, top, width, height } = visualRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;

    gsap.to(visualRef.current, {
      x: x * 20,
      y: y * 20,
      rotateY: x * 8,
      rotateX: -y * 8,
      duration: 0.6,
      ease: 'power2.out',
    });

    if (blobRef.current) {
      gsap.to(blobRef.current, {
        x: -x * 40,
        y: -y * 40,
        duration: 0.8,
        ease: 'power2.out',
      });
    }
  };

  const handleMouseLeave = () => {
    if (visualRef.current) {
      gsap.to(visualRef.current, {
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        duration: 0.8,
        ease: 'power2.out',
      });
    }
  };

  return (
    <SliderWrapper onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      {/* Organic Raoul Gaillard style background shape */}
      <AmbientBlob ref={blobRef}>
        <svg viewBox="0 0 600 600">
          <path d="M421.5,339.5Q373,429,286.5,433Q200,437,137,370.5Q74,304,136.5,237.5Q199,171,284,142Q369,113,419.5,181.5Q470,250,421.5,339.5Z" />
        </svg>
      </AmbientBlob>

      <TopMetaBar>
        <SliderIndex>
          {currentProject.index}
          <span className="total">/ {String(projectsData.length).padStart(2, '0')}</span>
        </SliderIndex>

        <ContextTag>{currentProject.context}</ContextTag>

        <ViewSwitchBtn onClick={onToggleGridView}>
          <FiGrid size={13} />
          <span>Vue Grille</span>
        </ViewSwitchBtn>
      </TopMetaBar>

      <SlideMainContent>
        <SlideTextColumn>
          <ProjectRolePill>{currentProject.role} • {currentProject.period}</ProjectRolePill>

          <DisplayTitle>
            <span className="line">{currentProject.title}</span>
          </DisplayTitle>

          <SlideDescription>{currentProject.description}</SlideDescription>

          <MetaList>
            <MetaItem>
              <MetaLabel>Période</MetaLabel>
              <MetaVal>{currentProject.period}</MetaVal>
            </MetaItem>
            <MetaItem>
              <MetaLabel>Domaine</MetaLabel>
              <MetaVal>{currentProject.context}</MetaVal>
            </MetaItem>
          </MetaList>

          <ActionRow>
            <CaseStudyBtn onClick={() => setDrawerOpen(true)}>
              <span>Voir le Case Study</span>
              <FiArrowUpRight size={16} />
            </CaseStudyBtn>

            <GithubLinkBtn
              href={currentProject.githubLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={15} />
              <span>Dépôt GitHub</span>
            </GithubLinkBtn>
          </ActionRow>
        </SlideTextColumn>

        <SlideVisualColumn>
          <FloatingVisualWrapper ref={visualRef} onClick={() => setDrawerOpen(true)}>
            <FloatingBadge>{currentProject.tag}</FloatingBadge>
            <img src={currentProject.img} alt={currentProject.title} />
          </FloatingVisualWrapper>
        </SlideVisualColumn>
      </SlideMainContent>

      <SliderBottomBar>
        <SliderRail>
          {projectsData.map((p, idx) => (
            <RailStep
              key={p.id}
              active={currentIdx === idx}
              onClick={() => setCurrentIdx(idx)}
              title={p.title}
            >
              <span className="label">{p.index}</span>
              <span className="bar" />
            </RailStep>
          ))}
        </SliderRail>

        <NavArrows>
          <ArrowBtn onClick={prevSlide} aria-label="Projet précédent">
            <FiArrowLeft />
          </ArrowBtn>
          <ArrowBtn onClick={nextSlide} aria-label="Projet suivant">
            <FiArrowRight />
          </ArrowBtn>
        </NavArrows>
      </SliderBottomBar>

      {/* Case Study Drawer */}
      <DrawerBackdrop open={drawerOpen} onClick={() => setDrawerOpen(false)}>
        <DrawerContent open={drawerOpen} onClick={(e) => e.stopPropagation()}>
          <DrawerClose onClick={() => setDrawerOpen(false)} aria-label="Fermer">
            <FiX />
          </DrawerClose>

          <DrawerSection>
            <DrawerTitle>{currentProject.title}</DrawerTitle>
            <DrawerSub>
              {currentProject.context} • {currentProject.role} ({currentProject.period})
            </DrawerSub>

            <DrawerImage>
              <img src={currentProject.img} alt={currentProject.title} />
            </DrawerImage>

            <p style={{ fontFamily: 'Rubik', fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--text-secondary, #b5b5b5)', margin: '0 0 24px 0' }}>
              {currentProject.description}
            </p>
          </DrawerSection>

          <DrawerSection>
            <h4 style={{ fontFamily: 'Space Grotesk', fontSize: '1.1rem', textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '1px' }}>
              Livrables & Architecture
            </h4>
            <DeliverableList>
              {currentProject.deliverables.map((item, dIdx) => (
                <DeliverableLi key={dIdx}>
                  <FiCheck size={16} />
                  <span>{item}</span>
                </DeliverableLi>
              ))}
            </DeliverableList>
          </DrawerSection>

          <DrawerSection>
            <h4 style={{ fontFamily: 'Space Grotesk', fontSize: '1.1rem', textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '1px' }}>
              Stack & Technologies
            </h4>
            <TechTagsList>
              {currentProject.techs.map((tech, tIdx) => (
                <TechTagItem key={tIdx}>{tech}</TechTagItem>
              ))}
            </TechTagsList>
          </DrawerSection>

          <DrawerSection style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px' }}>
            <CaseStudyBtn as="a" href={currentProject.githubLink} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <FaGithub size={16} />
              <span>Accéder au code source sur GitHub</span>
              <FiArrowUpRight size={16} />
            </CaseStudyBtn>
          </DrawerSection>
        </DrawerContent>
      </DrawerBackdrop>
    </SliderWrapper>
  );
};

export default RaoulWorkSlider;
