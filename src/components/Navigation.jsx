import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { scrollToSection } from '../utils/scrollManager';
import { useTheme } from '../common/ThemeContext';
import CV from '../images/Abdessamade EL HACHMI Cv.pdf';
import { HiOutlineMenuAlt4, HiX } from 'react-icons/hi';
import { FiDownload, FiCamera, FiSun, FiMoon } from 'react-icons/fi';

const NavContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  background: var(--nav-bg, rgba(8, 8, 8, 0.85));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
  transition: transform 0.3s ease, background 0.3s ease;
`;

const ProgressBar = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, #888, var(--highlight, #fff));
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
  color: var(--text-primary, #f5f5f5);
  text-transform: uppercase;
  transition: color 0.3s ease;

  &:hover {
    color: var(--highlight, #fff);
  }
`;

const StatusDot = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.65rem;
  color: var(--text-muted, #a3a3a3);
  letter-spacing: 1px;
  text-transform: uppercase;
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.15));
  padding: 3px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: var(--highlight, #f5f5f5);
    box-shadow: 0 0 8px var(--highlight, #fff);
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.85); }
  }

  @media (max-width: 860px) {
    display: none;
  }
`;

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 24px;

  @media (max-width: 1040px) {
    display: none;
  }
`;

const NavLink = styled.button`
  background: none;
  border: none;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.74rem;
  letter-spacing: 1.2px;
  color: ${({ active }) => (active ? 'var(--highlight, #ffffff)' : 'var(--text-muted, #888888)')};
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
    background: var(--highlight, #ffffff);
    transition: width 0.25s ease;
  }

  &:hover {
    color: var(--highlight, #ffffff);
    &::after {
      width: 100%;
    }
  }
`;

const RightActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ThemeToggleBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  background: transparent;
  color: var(--text-primary, #ffffff);
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.2));
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  border-radius: 2px;
  transition: all 0.25s ease;

  &:hover {
    border-color: var(--highlight);
    background: var(--highlight);
    color: var(--inv-highlight);
  }

  @media (max-width: 480px) {
    padding: 6px 8px;
    span.label {
      display: none;
    }
  }
`;

const StudioButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  background: transparent;
  color: var(--text-primary, #ffffff);
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.2));
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  border-radius: 2px;
  transition: all 0.25s ease;

  &:hover {
    border-color: var(--highlight);
    background: var(--highlight);
    color: var(--inv-highlight);
  }

  @media (max-width: 640px) {
    display: none;
  }
`;

const CvButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  background: var(--highlight, #ffffff);
  color: var(--inv-highlight, #080808);
  font-family: 'Roboto Mono', monospace;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  text-decoration: none;
  border-radius: 2px;
  border: 1px solid var(--highlight, #ffffff);
  transition: all 0.3s ease;

  &:hover {
    background: transparent;
    color: var(--highlight, #ffffff);
  }

  @media (max-width: 480px) {
    padding: 6px 10px;
    font-size: 0.68rem;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.2));
  color: var(--text-primary, #f5f5f5);
  width: 38px;
  height: 38px;
  border-radius: 2px;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  cursor: pointer;
  transition: border-color 0.2s;

  &:hover {
    border-color: var(--highlight);
  }

  @media (max-width: 1040px) {
    display: inline-flex;
  }
`;

const MobileDrawer = styled.div`
  position: fixed;
  top: 60px;
  left: 0;
  width: 100%;
  height: calc(100dvh - 60px);
  background: var(--nav-bg, rgba(8, 8, 8, 0.98));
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
  border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
`;

const MobileNavList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
`;

const MobileNavLink = styled.button`
  background: none;
  border: none;
  text-align: left;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.35rem;
  font-weight: 500;
  letter-spacing: 1px;
  color: ${({ active }) => (active ? 'var(--highlight, #ffffff)' : 'var(--text-muted, #777777)')};
  cursor: pointer;
  padding: 10px 0;
  border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.06));
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-transform: uppercase;

  span.idx {
    font-family: 'Roboto Mono', monospace;
    font-size: 0.8rem;
    color: var(--text-muted, #555);
  }
`;

const MobileFooter = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  color: var(--text-muted, #777);
`;

const navItems = [
  { id: '#profil', label: 'Profil', number: '01' },
  { id: '#portraits', label: 'Portraits', number: '02' },
  { id: '#experience', label: 'Expérience', number: '03' },
  { id: '#projects', label: 'Projets', number: '04' },
  { id: '#skills', label: 'Expertise', number: '05' },
  { id: '#education', label: 'Formation', number: '06' },
  { id: '#contact', label: 'Contact', number: '07' },
];

const Navigation = ({ onOpenStudio }) => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('#profil');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLight = theme === 'light';

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }

      const sections = ['#profil', '#portraits', '#experience', '#projects', '#skills', '#education', '#contact'];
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
            <ThemeToggleBtn onClick={toggleTheme} title="Basculer entre Noir & Blanc et Blanc & Noir (Inverse)">
              {isLight ? <FiMoon size={13} /> : <FiSun size={13} />}
              <span className="label">{isLight ? 'Blanc & Noir' : 'Noir & Blanc'}</span>
            </ThemeToggleBtn>

            <StudioButton onClick={onOpenStudio} title="Gérer vos 4 photos de profil">
              <FiCamera size={13} />
              <span>Photos</span>
            </StudioButton>

            <CvButton href={CV} download="Abdessamade_EL_HACHMI_CV.pdf">
              <FiDownload size={13} />
              <span>CV</span>
            </CvButton>

            <MobileMenuButton
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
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
          <div style={{ display: 'flex', gap: '8px' }}>
            <ThemeToggleBtn onClick={toggleTheme} style={{ flex: 1, justifyContent: 'center' }}>
              {isLight ? <FiMoon size={13} /> : <FiSun size={13} />}
              <span>{isLight ? 'Blanc & Noir (Inverse)' : 'Noir & Blanc'}</span>
            </ThemeToggleBtn>
            <StudioButton onClick={() => { setMobileOpen(false); onOpenStudio(); }} style={{ display: 'inline-flex', flex: 1, justifyContent: 'center' }}>
              <FiCamera size={13} />
              <span>Mes Photos</span>
            </StudioButton>
          </div>
          <CvButton href={CV} download="Abdessamade_EL_HACHMI_CV.pdf" style={{ textAlign: 'center', justifyContent: 'center' }}>
            <FiDownload size={14} /> Télécharger Mon CV (PDF)
          </CvButton>
        </MobileFooter>
      </MobileDrawer>
    </>
  );
};

export default Navigation;
