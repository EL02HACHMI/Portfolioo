import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { scrollToSection } from '../utils/scrollManager';
import CV from '../images/Abdessamade EL HACHMI Cv.pdf';
import { HiOutlineMenuAlt4, HiX } from 'react-icons/hi';
import { FiDownload } from 'react-icons/fi';

const NavContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  background: rgba(8, 8, 8, 0.75);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  transition: transform 0.3s ease, background 0.3s ease;
`;

const ProgressBar = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, #555, #fff);
  width: ${({ progress }) => `${progress}%`};
  transition: width 0.1s linear;
`;

const NavInner = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
    height: 60px;
    padding: 0 16px;
  }
`;

const Brand = styled.button`
  background: none;
  border: none;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  text-align: left;
`;

const BrandName = styled.span`
  font-family: 'Space Grotesk', 'Rubik', sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 2px;
  color: #f5f5f5;
  text-transform: uppercase;
  transition: color 0.3s ease;

  &:hover {
    color: #fff;
  }
`;

const StatusDot = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.65rem;
  color: #a3a3a3;
  letter-spacing: 1px;
  text-transform: uppercase;
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: #f5f5f5;
    box-shadow: 0 0 8px #fff;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.85); }
  }

  @media (max-width: 640px) {
    display: none;
  }
`;

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: 900px) {
    display: none;
  }
`;

const NavLink = styled.button`
  background: none;
  border: none;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.78rem;
  letter-spacing: 1.5px;
  color: ${({ active }) => (active ? '#ffffff' : '#888888')};
  cursor: pointer;
  padding: 6px 0;
  position: relative;
  transition: color 0.25s ease;
  text-transform: uppercase;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: ${({ active }) => (active ? '100%' : '0%')};
    height: 1px;
    background: #ffffff;
    transition: width 0.25s ease;
  }

  &:hover {
    color: #ffffff;
    &::after {
      width: 100%;
    }
  }
`;

const RightActions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const CvButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: #ffffff;
  color: #080808;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-decoration: none;
  border-radius: 2px;
  border: 1px solid #ffffff;
  transition: all 0.3s ease;

  &:hover {
    background: transparent;
    color: #ffffff;
  }

  @media (max-width: 480px) {
    padding: 6px 12px;
    font-size: 0.7rem;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #f5f5f5;
  width: 38px;
  height: 38px;
  border-radius: 2px;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  cursor: pointer;
  transition: border-color 0.2s;

  &:hover {
    border-color: #fff;
  }

  @media (max-width: 900px) {
    display: inline-flex;
  }
`;

const MobileDrawer = styled.div`
  position: fixed;
  top: 60px;
  left: 0;
  width: 100%;
  height: calc(100dvh - 60px);
  background: rgba(8, 8, 8, 0.98);
  backdrop-filter: blur(20px);
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transform: ${({ open }) => (open ? 'translateY(0)' : 'translateY(-100%)')};
  opacity: ${({ open }) => (open ? '1' : '0')};
  visibility: ${({ open }) => (open ? 'visible' : 'hidden')};
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 99;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const MobileNavList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const MobileNavLink = styled.button`
  background: none;
  border: none;
  text-align: left;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.5rem;
  font-weight: 500;
  letter-spacing: 1px;
  color: ${({ active }) => (active ? '#ffffff' : '#777777')};
  cursor: pointer;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-transform: uppercase;

  span.idx {
    font-family: 'Roboto Mono', monospace;
    font-size: 0.8rem;
    color: #555;
  }
`;

const MobileFooter = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  color: #777;
`;

const navItems = [
  { id: '#profil', label: 'Profil', number: '01' },
  { id: '#experience', label: 'Expérience', number: '02' },
  { id: '#projects', label: 'Projets', number: '03' },
  { id: '#skills', label: 'Expertise', number: '04' },
  { id: '#education', label: 'Formation', number: '05' },
  { id: '#contact', label: 'Contact', number: '06' },
];

const Navigation = () => {
  const [activeSection, setActiveSection] = useState('#profil');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }

      // Determine active section based on scroll position
      const sections = ['#profil', '#experience', '#projects', '#skills', '#education', '#contact'];
      for (const sectionId of sections) {
        const el = document.querySelector(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <NavContainer>
        <ProgressBar progress={scrollProgress} />
        <NavInner>
          <Brand onClick={() => handleNavClick('#profil')}>
            <BrandName>A. EL HACHMI</BrandName>
            <StatusDot>M2 MIAGE • DISPONIBLE</StatusDot>
          </Brand>

          <NavLinks>
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                active={activeSection === item.id}
                onClick={() => handleNavClick(item.id)}
              >
                {item.number}. {item.label}
              </NavLink>
            ))}
          </NavLinks>

          <RightActions>
            <CvButton href={CV} download="Abdessamade_EL_HACHMI_CV.pdf">
              <FiDownload size={13} />
              <span>Mon CV</span>
            </CvButton>

            <MobileMenuButton
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <HiX /> : <HiOutlineMenuAlt4 />}
            </MobileMenuButton>
          </RightActions>
        </NavInner>
      </NavContainer>

      <MobileDrawer open={mobileOpen}>
        <MobileNavList>
          {navItems.map((item) => (
            <MobileNavLink
              key={item.id}
              active={activeSection === item.id}
              onClick={() => handleNavClick(item.id)}
            >
              <span>{item.label}</span>
              <span className="idx">{item.number} {'//'}</span>
            </MobileNavLink>
          ))}
        </MobileNavList>

        <MobileFooter>
          <div>MASTER 2 MIAGE • AMIENS, FRANCE</div>
          <CvButton href={CV} download="Abdessamade_EL_HACHMI_CV.pdf" style={{ textAlign: 'center', justifyContent: 'center' }}>
            <FiDownload size={14} /> Télécharger Curriculum Vitae
          </CvButton>
        </MobileFooter>
      </MobileDrawer>
    </>
  );
};

export default Navigation;
