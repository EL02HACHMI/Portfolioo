import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { FaReact, FaPython } from 'react-icons/fa';
import CardTilt from '../components/CardTilt';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SectionWrapper = styled.section`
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
  gap: 32px;
`;

const ExperienceCard = styled.div`
  background: #0d0d0d;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 36px 40px;
  position: relative;
  transition: all 0.35s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 3px;
    height: 100%;
    background: ${({ active }) => (active ? '#ffffff' : 'transparent')};
    transition: background 0.3s ease;
  }

  &:hover {
    border-color: rgba(255, 255, 255, 0.35);
    background: #121212;
    &::before {
      background: #ffffff;
    }
  }

  @media (max-width: 768px) {
    padding: 24px 20px;
  }
`;

const CardTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
  }
`;

const RoleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const RoleTitle = styled.h3`
  font-family: 'Syne', 'Space Grotesk', sans-serif;
  font-size: clamp(1.3rem, 2vw, 1.7rem);
  font-weight: 700;
  color: #ffffff;
  margin: 0;
  letter-spacing: -0.3px;
`;

const CompanyLocation = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.85rem;
  color: #c0c0c0;
  flex-wrap: wrap;

  span.company {
    color: #ffffff;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-color: rgba(255, 255, 255, 0.3);
  }
`;

const BadgeYear = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 6px 14px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  color: #ffffff;
  border-radius: 2px;
  flex-shrink: 0;
`;

const DeliverablesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 24px 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const DeliverableItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-family: 'Rubik', sans-serif;
  font-size: 0.95rem;
  line-height: 1.6;
  color: #b5b5b5;

  svg {
    color: #ffffff;
    margin-top: 5px;
    flex-shrink: 0;
  }
`;

const TechStackRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
`;

const TechLabel = styled.span`
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  color: #666;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-right: 4px;
`;

const TechPill = styled.span`
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 4px 10px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  color: #d0d0d0;
  border-radius: 2px;
  transition: all 0.2s ease;

  &:hover {
    background: #ffffff;
    color: #080808;
    border-color: #ffffff;
  }
`;

const experiences = [
  {
    year: '2025',
    role: 'Développement Web Front-end et UI/UX designer',
    company: 'Duplix France',
    location: 'France',
    deliverables: [
      'Refonte globale du site web et intégration Front-End complète avec React.js, HTML5, CSS3 et Bootstrap.',
      'Architecture et développement de composants réutilisables à haute maintenabilité et optimisation fine des performances de rendu.',
      'Conception de maquettes interactives et de parcours utilisateurs ergonomiques sur Figma.',
      'Collaboration active en équipe Agile (itérations sprints, revues de code hebdomadaires et échanges techniques).',
    ],
    technologies: ['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Figma', 'Agile / Scrum'],
    icon: <FaReact />,
  },
  {
    year: '2024',
    role: 'Développement et analyse algorithmique',
    company: 'Lab EPROAD France',
    location: 'France',
    deliverables: [
      'Conception et développement en Python d’un algorithme d’optimisation multi-objectif complexe.',
      'Implémentation de métaheuristiques hybrides avancées : Knapsack, Grey Wolf Optimizer (GWO) et recherche locale 2-opt.',
      'Mesures de complexité, analyse des performances et mise en place de batteries de tests automatisés pour l’optimisation des résultats.',
      'Application de méthodes d’intelligence computationnelle à des problématiques concrètes de traitement de données (Data).',
    ],
    technologies: ['Python', 'Optimisation', 'Métaheuristiques (GWO, 2-opt)', 'Analyse de performances', 'Data Science'],
    icon: <FaPython />,
  },
];

const Experience = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-card-item',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.18,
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
    <SectionWrapper id="experience" ref={containerRef}>
      <Inner>
        <SectionHeader>
          <div>
            <SectionTag>[ 02 // PARCOURS PROFESSIONNEL ]</SectionTag>
            <SectionHeading>EXPÉRIENCES EN ENTREPRISE</SectionHeading>
          </div>
          <SectionSub>
            FRONT-END, UI/UX & INGÉNIERIE ALGORITHMIQUE
          </SectionSub>
        </SectionHeader>

        <TimelineContainer>
          {experiences.map((exp, index) => (
            <CardTilt key={index} maxRotation={2}>
              <ExperienceCard className="exp-card-item" active={index === 0}>
                <CardTop>
                  <RoleBlock>
                    <RoleTitle>{exp.role}</RoleTitle>
                    <CompanyLocation>
                      <span className="company">{exp.company}</span>
                      <span>•</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <FiMapPin size={12} /> {exp.location}
                      </span>
                    </CompanyLocation>
                  </RoleBlock>

                  <BadgeYear>
                    <FiCalendar size={13} />
                    <span>{exp.year}</span>
                  </BadgeYear>
                </CardTop>

                <DeliverablesList>
                  {exp.deliverables.map((item, dIdx) => (
                    <DeliverableItem key={dIdx}>
                      <FiCheckCircle size={15} />
                      <span>{item}</span>
                    </DeliverableItem>
                  ))}
                </DeliverablesList>

                <TechStackRow>
                  <TechLabel>Technologies :</TechLabel>
                  {exp.technologies.map((tech, tIdx) => (
                    <TechPill key={tIdx}>{tech}</TechPill>
                  ))}
                </TechStackRow>
              </ExperienceCard>
            </CardTilt>
          ))}
        </TimelineContainer>
      </Inner>
    </SectionWrapper>
  );
};

export default Experience;
