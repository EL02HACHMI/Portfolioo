import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiChevronDown, FiCalendar, FiMapPin, FiAward } from 'react-icons/fi';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EducationSectionWrapper = styled.section`
  position: relative;
  background-color: #080808;
  color: #f5f5f5;
  padding: 120px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);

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
  margin-bottom: 70px;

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

const TimelineContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const TimelineCard = styled.div`
  background: ${({ expanded }) => (expanded ? '#121212' : '#0d0d0d')};
  border: 1px solid ${({ expanded }) => (expanded ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.1)')};
  padding: 28px 32px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    border-color: rgba(255, 255, 255, 0.3);
    background: #111111;
  }

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`;

const CardMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`;

const YearBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 1.5px;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.08);
  padding: 4px 10px;
  border-radius: 2px;
`;

const StatusTag = styled.span`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.68rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.15);
  padding: 2px 8px;
  border-radius: 2px;
`;

const FlagWrapper = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  line-height: 0;
  border-radius: 2px;
  overflow: hidden;
`;

const DegreeTitle = styled.h3`
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(1.15rem, 1.8vw, 1.45rem);
  font-weight: 600;
  color: #ffffff;
  margin: 10px 0 6px 0;
  letter-spacing: 0.5px;
`;

const InstitutionName = styled.p`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.85rem;
  color: #a3a3a3;
  margin: 0;
`;

const ToggleIcon = styled.div`
  color: #ffffff;
  font-size: 1.25rem;
  transform: ${({ expanded }) => (expanded ? 'rotate(180deg)' : 'rotate(0deg)')};
  transition: transform 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  flex-shrink: 0;

  @media (max-width: 640px) {
    position: absolute;
    top: 20px;
    right: 20px;
  }
`;

const ExpandedDetails = styled.div`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-family: 'Rubik', sans-serif;
  font-size: 0.95rem;
  line-height: 1.6;
  color: #c4c4c4;
`;

const ModulesList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
`;

const ModuleTag = styled.span`
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 4px 10px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  color: #a3a3a3;
  border-radius: 2px;
`;

// Flags SVGs (preserved from original)
const FranceFlag = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 512 356.18"
    width="22"
    height="15"
  >
    <path fill="#273375" d="M0 0h170.6v356.18H0z" />
    <path fill="#ffffff" d="M170.6 0h170.8v356.18H170.6z" />
    <path fill="#E1000F" d="M341.4 0H512v356.18H341.4z" />
  </svg>
);

const MoroccoFlag = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 640 480"
    width="22"
    height="15"
  >
    <path fill="#c1272d" d="M0 0h640v480H0z" />
    <path
      fill="#0f7a41"
      d="M320 191.3l34.3 50.6-20.8-61.2 55.7-39.8-68.8-.6-11-61.7-11 61.6-68.8.7 55.7 39.8-20.8 61.2z"
    />
  </svg>
);

const cvEducationData = [
  {
    degree: 'Master 2 Informatique – Parcours MIAGE',
    institution: 'Université de Picardie Jules Verne, Amiens',
    year: '2025 – en cours',
    status: 'Diplôme en cours',
    flag: <FranceFlag />,
    description:
      'Spécialisation en ingénierie logicielle et systèmes d’information, avec une orientation marquée vers le développement web et l’intelligence artificielle appliquée : intégration d’API LLM, agents IA, RAG, architectures propres et méthodes agiles.',
    modules: ['Développement Web & Full-Stack', 'Intelligence artificielle appliquée (agents, RAG)', 'Génie Logiciel Avancé', 'Clean Architecture & API', 'Conduite de projet Agile'],
  },
  {
    degree: 'Master 1 MIAGE (Méthodes Informatiques Appliquées à la Gestion)',
    institution: 'Université de Picardie Jules Verne, Amiens',
    year: '2024 – 2025',
    flag: <FranceFlag />,
    description:
      'Approfondissement du développement Full-Stack, modélisation UML avancée, conception de bases relationnelles MySQL et architectures logicielles Clean Architecture.',
    modules: ['Architecture Web', 'Bases de Données Relationnelles', 'Génie Logiciel', 'Conduite de Projet SI'],
  },
  {
    degree: 'Licence 3 MIAGE',
    institution: 'Université de Picardie Jules Verne, Amiens',
    year: '2023 – 2024',
    flag: <FranceFlag />,
    description:
      'Consolidation des compétences fondamentales en programmation web, modélisation objet, algorithmique et gestion des systèmes informatiques.',
    modules: ['Programmation Web (React/JS)', 'Modélisation UML', 'Systèmes & Réseaux', 'Statistiques & Gestion'],
  },
  {
    degree: 'Licence Fondamentale SMI (Génie Logiciel) / Licence 3 MIAGE',
    institution: 'Faculté des Sciences, Agadir',
    year: '2021 – 2023',
    flag: <MoroccoFlag />,
    description:
      'Fondations théoriques et pratiques en sciences informatiques : structures de données complexes, complexité algorithmique, POO et bases de données.',
    modules: ['Algorithmique & Graphes', 'Conception Orientée Objet', 'SQL & PL/SQL', 'Méthodes Agiles'],
  },
  {
    degree: 'DUT Informatique',
    institution: 'École Supérieure de Technologie, Guelmim',
    year: '2019 – 2021',
    flag: <MoroccoFlag />,
    description:
      'Formation technologique de deux ans axée sur le développement logiciel, la programmation système et les technologies web.',
    modules: ['Développement C/C++', 'Web dynamique PHP/MySQL', 'Réseaux informatiques', 'Projet de synthèse'],
  },
];

const Education = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-card-item',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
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

  const handleToggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <EducationSectionWrapper id="education" ref={containerRef}>
      <Inner>
        <SectionHeader>
          <div>
            <SectionTag>[ 05 // PARCOURS ACADÉMIQUE ]</SectionTag>
            <SectionHeading>FORMATION & DIPLÔMES</SectionHeading>
          </div>
          <SectionSub>
            UNIVERSITÉ DE PICARDIE JULES VERNE & MIAGE
          </SectionSub>
        </SectionHeader>

        <TimelineContainer>
          {cvEducationData.map((item, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <TimelineCard
                key={index}
                className="timeline-card-item"
                expanded={isExpanded}
                onClick={() => handleToggle(index)}
              >
                <CardHeader>
                  <div>
                    <CardMeta>
                      <YearBadge>
                        <FiCalendar size={12} />
                        {item.year}
                      </YearBadge>
                      {item.status && <StatusTag>{item.status}</StatusTag>}
                      <FlagWrapper>{item.flag}</FlagWrapper>
                    </CardMeta>
                    <DegreeTitle>{item.degree}</DegreeTitle>
                    <InstitutionName>
                      <FiMapPin size={12} />
                      {item.institution}
                    </InstitutionName>
                  </div>

                  <ToggleIcon expanded={isExpanded} aria-label="Toggle details">
                    <FiChevronDown />
                  </ToggleIcon>
                </CardHeader>

                {isExpanded && (
                  <ExpandedDetails>
                    <p>{item.description}</p>
                    <ModulesList>
                      {item.modules.map((mod, mIdx) => (
                        <ModuleTag key={mIdx}>{mod}</ModuleTag>
                      ))}
                    </ModulesList>
                  </ExpandedDetails>
                )}
              </TimelineCard>
            );
          })}
        </TimelineContainer>
      </Inner>
    </EducationSectionWrapper>
  );
};

export default Education;