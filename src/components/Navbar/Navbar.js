import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: ${props => props.scrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.05)'};
  backdrop-filter: ${props => props.scrolled ? 'blur(10px)' : 'blur(5px)'};
  padding: 1.25rem 2rem;
  z-index: 1000;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: ${props => props.scrolled ? '0 4px 20px rgba(0,0,0,0.08)' : 'none'};
  border-bottom: ${props => props.scrolled ? '1px solid rgba(201, 168, 124, 0.1)' : '1px solid rgba(255, 255, 255, 0.1)'};
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  color: ${props => props.scrolled ? 'var(--color-secondary)' : '#fff'};
  text-decoration: none;
  font-size: 1.75rem;
  font-weight: 700;
  z-index: 1001;
  font-family: var(--font-heading);
  letter-spacing: 1px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &::before {
    content: '✦';
    color: var(--color-primary);
    font-size: 1.5rem;
  }

  &:hover {
    color: var(--color-primary);
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    right: ${props => props.isOpen ? '0' : '-100%'};
    height: 100vh;
    width: 70%;
    max-width: 300px;
    background: ${props => props.scrolled ? 'white' : 'rgba(51, 51, 51, 0.98)'};
    flex-direction: column;
    padding: 5rem 2rem 2rem;
    transition: right 0.3s ease;
    box-shadow: -2px 0 10px rgba(0,0,0,0.1);
  }
`;

const NavLink = styled(Link)`
  color: ${props => props.scrolled ? 'var(--color-text)' : '#fff'};
  text-decoration: none;
  font-weight: 500;
  position: relative;
  transition: all 0.3s ease;
  font-size: 1rem;
  letter-spacing: 0.5px;

  &:after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -8px;
    width: 0;
    height: 2px;
    background: var(--color-primary);
    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover {
    color: var(--color-primary);
  }

  &:hover:after,
  &.active:after {
    width: 100%;
  }

  &.active {
    color: var(--color-primary);
  }

  @media (max-width: 768px) {
    font-size: 1.3rem;
    padding: 0.75rem 0;
  }
`;

const Hamburger = styled.button`
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  z-index: 1001;
  padding: 0.5rem;

  @media (max-width: 768px) {
    display: flex;
  }

  span {
    width: 25px;
    height: 3px;
    background: ${props => props.scrolled ? '#333' : '#fff'};
    transition: all 0.3s ease;
    border-radius: 2px;

    &:nth-child(1) {
      transform: ${props => props.isOpen ? 'rotate(45deg) translateY(8px)' : 'none'};
    }

    &:nth-child(2) {
      opacity: ${props => props.isOpen ? '0' : '1'};
    }

    &:nth-child(3) {
      transform: ${props => props.isOpen ? 'rotate(-45deg) translateY(-8px)' : 'none'};
    }
  }
`;

const Overlay = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'block' : 'none'};
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
  }
`;

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      <Nav scrolled={scrolled}>
        <NavContainer>
          <Logo to="/" scrolled={scrolled}>
            ANUKRAFT
          </Logo>
          <Hamburger
            scrolled={scrolled}
            isOpen={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </Hamburger>
          <NavLinks isOpen={isOpen} scrolled={scrolled}>
            <NavLink
              to="/"
              scrolled={scrolled}
              className={location.pathname === '/' ? 'active' : ''}
            >
              Home
            </NavLink>
            <NavLink
              to="/services"
              scrolled={scrolled}
              className={location.pathname === '/services' ? 'active' : ''}
            >
              Services
            </NavLink>
            <NavLink
              to="/portfolio"
              scrolled={scrolled}
              className={location.pathname === '/portfolio' ? 'active' : ''}
            >
              Portfolio
            </NavLink>
            <NavLink
              to="/contact"
              scrolled={scrolled}
              className={location.pathname === '/contact' ? 'active' : ''}
            >
              Contact
            </NavLink>
          </NavLinks>
        </NavContainer>
      </Nav>
      <Overlay isOpen={isOpen} onClick={() => setIsOpen(false)} />
    </>
  );
}

export default Navbar;