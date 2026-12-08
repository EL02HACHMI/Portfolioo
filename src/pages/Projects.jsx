import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaGithub } from 'react-icons/fa';
import { FiArrowUpRight, FiLayers, FiCheckCircle } from 'react-icons/fi';
import Illumi from '../images/Illumi.jpg';
import RUNNIN from '../images/RUNNIN.jpg';
import lol from '../images/lol.jpg';
import contact1 from '../images/contact1.jpg';
import rag from '../images/rag.svg';
import agentflow from '../images/agentflow.svg';
import CardTilt from '../components/CardTilt';
import RaoulWorkSlider from '../components/RaoulWorkSlider';
import { FiGrid, FiSliders } from 'react-icons/fi';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ProjectsSectionWrapper = styled.section`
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
  margin-bottom: 50px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 30px;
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

// Filter Tabs (Modern Front-End Dev Showcase)
const FilterBar = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 60px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

const FilterButton = styled.button`
  background: ${({ active }) => (active ? '#ffffff' : 'rgba(255, 255, 255, 0.04)')};
  color: ${({ active }) => (active ? '#080808' : '#a3a3a3')};
  border: 1px solid ${({ active }) => (active ? '#ffffff' : 'rgba(255, 255, 255, 0.12)')};
  padding: 8px 18px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  border-radius: 2px;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    color: ${({ active }) => (active ? '#080808' : '#ffffff')};
    border-color: #ffffff;
  }
`;

const ProjectsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 80px;

  @media (max-width: 768px) {
    gap: 50px;
  }
`;

const ProjectCard = styled.article`
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 48px;
  align-items: center;
  background: #0d0d0d;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 36px;
  transition: border-color 0.4s ease, transform 0.4s ease;

  &:hover {
    border-color: rgba(255, 255, 255, 0.35);
  }

  /* Alternate layout */
  &:nth-child(even) {
    grid-template-columns: 0.8fr 1.2fr;
    .project-image-column {
      order: 2;
    }
    .project-content-column {
      order: 1;
    }
  }

  @media (max-width: 960px) {
    grid-template-columns: 1fr !important;
    gap: 32px;
    padding: 24px;

    &:nth-child(even) {
      .project-image-column {
        order: 1 !important;
      }
      .project-content-column {
        order: 2 !important;
      }
    }
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #151515;
  border: 1px solid rgba(255, 255, 255, 0.08);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(100%) contrast(105%);
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s ease;
  }

  &:hover img {
    transform: scale(1.04);
    filter: grayscale(20%) contrast(110%);
  }
`;

const FlagshipBadge = styled.div`
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
  background: rgba(8, 8, 8, 0.9);
  backdrop-filter: blur(8px);
  border: 1px solid #ffffff;
  padding: 6px 12px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 1.5px;
  color: #ffffff;
  text-transform: uppercase;
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const MetaRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ProjectIndex = styled.span`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.85rem;
  letter-spacing: 2px;
  color: #666;
`;

const ProjectCategory = styled.span`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 1px;
  color: #a3a3a3;
  text-transform: uppercase;
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 3px 8px;
`;

const ProjectTitle = styled.h3`
  font-family: 'Syne', 'Space Grotesk', sans-serif;
  font-size: clamp(1.8rem, 2.5vw, 2.4rem);
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.5px;
  margin: 0;
  text-transform: uppercase;
`;

const ProjectDescription = styled.p`
  font-family: 'Rubik', sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #b5b5b5;
  margin: 0;
`;

const HighlightsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const HighlightItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-family: 'Rubik', sans-serif;
  font-size: 0.88rem;
  color: #9e9e9e;
  line-height: 1.5;

  svg {
    color: #ffffff;
    margin-top: 4px;
    flex-shrink: 0;
  }
`;

const TechTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const TechTag = styled.span`
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 4px 10px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  color: #a3a3a3;
  border-radius: 2px;
  transition: all 0.2s ease;

  &:hover {
    background: #ffffff;
    color: #080808;
    border-color: #ffffff;
  }
`;

const ProjectActions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding-top: 6px;
`;

const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: #ffffff;
  color: #080808;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-decoration: none;
  text-transform: uppercase;
  border: 1px solid #ffffff;
  transition: all 0.3s ease;

  &:hover {
    background: transparent;
    color: #ffffff;
  }
`;

const BadgeSpec = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  color: #777;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 8px 14px;
  border-radius: 2px;
`;

const projectsList = [
  {
    id: 'rag-assistant',
    index: '01',
    category: 'IA / RAG · Full-Stack',
    filterTag: 'fullstack',
    title: 'Assistant de support intelligent (RAG)',
    isFlagship: true,
    description:
      'Assistant conversationnel capable de répondre aux questions des clients à partir de la documentation technique, grâce à une architecture RAG complète (embeddings, récupération et génération).',
    highlights: [
      'Architecture RAG : embeddings, récupération vectorielle et génération à partir de la documentation.',
      'Interface React.js et API Node.js exposant l’assistant.',
      'Évaluation de la qualité des réponses et optimisation continue des prompts.',
      'Déploiement de la solution et suivi des usages.',
    ],
    techs: ['React.js', 'Node.js', 'LangChain', 'API OpenAI', 'PostgreSQL (pgvector)', 'Embeddings'],
    githubLink: 'https://github.com/EL02HACHMI',
    img: rag,
  },
  {
    id: 'agentflow',
    index: '02',
    category: 'IA / Agents · Orchestration',
    filterTag: 'fullstack',
    title: 'AgentFlow — Orchestration d’agents IA',
    description:
      'Plateforme d’orchestration multi-agents pour la production de contenu : recherche, rédaction et relecture pilotées par des agents coordonnés.',
    highlights: [
      'Pipeline multi-agents (recherche, rédaction, relecture) orchestré avec LangGraph.',
      'Garde-fous contre les injections de prompt et vérification automatique des sorties.',
      'Interface Next.js de pilotage et de monitoring des agents.',
      'Conteneurisation Docker et rédaction des tests.',
    ],
    techs: ['Next.js', 'TypeScript', 'LangGraph / CrewAI', 'Modèles LLM', 'Docker'],
    githubLink: 'https://github.com/EL02HACHMI',
    img: agentflow,
  },
  {
    id: 'soutenances',
    index: '03',
    category: 'Full-Stack / Clean Architecture',
    filterTag: 'fullstack',
    title: 'Digitalisation des soutenances',
    isFlagship: true,
    description:
      'Application web d’envergure conçue pour digitaliser l’intégralité du processus de gestion des soutenances universitaires, historiquement administré sous formulaires papier et classeurs Excel.',
    highlights: [
      'Conception UX/UI complète sous Figma et modélisation logicielle avec diagrammes UML.',
      'Front-End modulaire et réactif développé avec React.js.',
      'Back-End robuste développé en C#/.NET selon les stricts principes de Clean Architecture.',
      'Base de données MySQL avec gestion fine de 4 rôles : Administrateur, Évaluateur, Responsable UE, Étudiant.',
      'Conduite de projet en méthodologie Agile avec analyse des besoins lors de réunions hebdomadaires.',
    ],
    techs: ['React.js', 'C#/.NET', 'MySQL', 'Clean Architecture', 'Figma', 'UML', 'Git', 'Agile'],
    githubLink: 'https://github.com/EL02HACHMI',
    img: contact1,
  },
  {
    id: 'illumi',
    index: '02',
    category: 'E-Commerce / Front-End UI',
    filterTag: 'frontend',
    title: 'Illumi',
    description:
      'Site e-commerce épuré et immersif développé avec React.js, pensé pour valoriser des collections de produits avec fluidité, design responsive et micro-interactions soignées.',
    highlights: [
      'Interface catalogue moderne avec pagination fluide et panier réactif.',
      'Architecture en composants modulaires stylisés avec styled-components.',
      'Expérience utilisateur mobile-first optimisée pour tous formats d’écrans.',
    ],
    techs: ['React.js', 'Styled Components', 'JavaScript ES6+', 'Responsive Design'],
    githubLink: 'https://github.com/EL02HACHMI/E-commerce-Website',
    img: Illumi,
  },
  {
    id: 'runnin',
    index: '03',
    category: 'Jeu Vidéo / Unity C#',
    filterTag: 'game',
    title: 'RUNNIN',
    description:
      'Jeu de plateforme 2D multijoueur développé avec le moteur Unity. Exploite les boucles d’animation temps réel, la physique 2D et la logique de synchronisation.',
    highlights: [
      'Implémentation du système de physique 2D et détection fine des collisions.',
      'Programmation orientée objet avancée en C# pour la gestion des entités et mécaniques.',
      'Gestion dynamique de la caméra cinématique et des états des joueurs.',
    ],
    techs: ['Unity 2D', 'C# Scripting', 'Multiplayer Logic', 'Physics Engine', 'Game Design'],
    githubLink: 'https://github.com/EL02HACHMI/RUNNIN',
    img: RUNNIN,
  },
  {
    id: 'lol',
    index: '04',
    category: 'Web App / Gaming Explorer',
    filterTag: 'frontend',
    title: 'Champion préféré',
    description:
      'Application web explorant l’univers de League of Legends. Permet de naviguer dynamiquement parmi plus de 120 champions avec filtres statistiques et fiches détaillées.',
    highlights: [
      'Manipulation dynamique du DOM et chargement asynchrone des données.',
      'Filtres interactifs par rôles et caractéristiques de gameplay.',
      'Mise en page éditoriale valorisant les visuels officiels.',
    ],
    techs: ['JavaScript ES6', 'HTML5 / CSS3', 'DOM Dynamic Manipulation', 'UI Responsive'],
    githubLink: 'https://github.com/EL02HACHMI/Favorite-Champ',
    img: lol,
  },
];

const Projects = () => {
  const containerRef = useRef(null);
  const [viewMode, setViewMode] = useState('slider');
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projectsList
      : projectsList.filter((p) => p.filterTag === activeFilter || (activeFilter === 'frontend' && (p.filterTag === 'frontend' || p.filterTag === 'fullstack')));

  useEffect(() => {
    if (viewMode !== 'grid') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card-item',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.2,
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
  }, [activeFilter, viewMode]);

  return (
    <ProjectsSectionWrapper id="projects" ref={containerRef}>
      <Inner>
        <SectionHeader>
          <div>
            <SectionTag>[ 04 // WORK & RÉALISATIONS ]</SectionTag>
            <SectionHeading>PROJETS & INGÉNIERIE</SectionHeading>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FilterButton
              active={viewMode === 'slider'}
              onClick={() => setViewMode('slider')}
              title="Affichage Slider interactif façon Raoul Gaillard"
            >
              <FiSliders size={12} />
              <span>Slider Raoul Gaillard</span>
            </FilterButton>
            <FilterButton
              active={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              title="Affichage Grille globale"
            >
              <FiGrid size={12} />
              <span>Vue Grille</span>
            </FilterButton>
          </div>
        </SectionHeader>

        {viewMode === 'slider' ? (
          <RaoulWorkSlider onToggleGridView={() => setViewMode('grid')} />
        ) : (
          <>
            {/* Filter Bar */}
            <FilterBar>
              <FilterButton active={activeFilter === 'all'} onClick={() => setActiveFilter('all')}>
                Tous ({projectsList.length})
              </FilterButton>
              <FilterButton active={activeFilter === 'frontend'} onClick={() => setActiveFilter('frontend')}>
                Front-End Web
              </FilterButton>
              <FilterButton active={activeFilter === 'fullstack'} onClick={() => setActiveFilter('fullstack')}>
                Full-Stack & C#/.NET
              </FilterButton>
              <FilterButton active={activeFilter === 'game'} onClick={() => setActiveFilter('game')}>
                Unity & Jeux Vidéo
              </FilterButton>
            </FilterBar>

        <ProjectsGrid>
          {filteredProjects.map((project) => (
            <CardTilt key={project.id} maxRotation={2}>
              <ProjectCard className="project-card-item">
              <div className="project-image-column">
                <ImageContainer>
                  {project.isFlagship && <FlagshipBadge>★ PROJET CV VEDETTE</FlagshipBadge>}
                  <img src={project.img} alt={`Capture du projet ${project.title}`} />
                </ImageContainer>
              </div>

              <CardContent className="project-content-column">
                <MetaRow>
                  <ProjectIndex>{project.index} {'//'}</ProjectIndex>
                  <ProjectCategory>{project.category}</ProjectCategory>
                </MetaRow>

                <ProjectTitle>{project.title}</ProjectTitle>
                <ProjectDescription>{project.description}</ProjectDescription>

                {project.highlights && (
                  <HighlightsList>
                    {project.highlights.map((hl, hIdx) => (
                      <HighlightItem key={hIdx}>
                        <FiCheckCircle size={14} />
                        <span>{hl}</span>
                      </HighlightItem>
                    ))}
                  </HighlightsList>
                )}

                <TechTags>
                  {project.techs.map((tech, tIdx) => (
                    <TechTag key={tIdx}>{tech}</TechTag>
                  ))}
                </TechTags>

                <ProjectActions>
                  <ActionLink
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Dépôt de ${project.title}`}
                  >
                    <FaGithub size={15} />
                    <span>Dépôt GitHub</span>
                    <FiArrowUpRight size={14} />
                  </ActionLink>

                  {project.isFlagship && (
                    <BadgeSpec>
                      <FiLayers size={13} />
                      <span>Clean Architecture C# / React</span>
                    </BadgeSpec>
                  )}
                </ProjectActions>
              </CardContent>
            </ProjectCard>
          </CardTilt>
        ))}
        </ProjectsGrid>
        </>
        )}
      </Inner>
    </ProjectsSectionWrapper>
  );
};

export default Projects;
