import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
`;

const HeroSection = styled.section`
  height: 100vh;
  background-image: linear-gradient(135deg, rgba(44, 62, 80, 0.85) 0%, rgba(44, 62, 80, 0.7) 100%),
    url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 150px;
    background: linear-gradient(to top, rgba(255,255,255,0.1), transparent);
  }

  @media (max-width: 768px) {
    background-attachment: scroll;
  }
`;

const HeroContent = styled.div`
  max-width: 900px;
  padding: 2rem;
  z-index: 1;
  animation: ${fadeInUp} 1s ease-out;

  h1 {
    font-size: 4.5rem;
    margin-bottom: 1.5rem;
    font-weight: 700;
    font-family: var(--font-heading);
    line-height: 1.1;
    text-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);

    @media (max-width: 768px) {
      font-size: 3rem;
    }

    @media (max-width: 480px) {
      font-size: 2.25rem;
    }
  }

  p {
    font-size: 1.35rem;
    margin-bottom: 2.5rem;
    line-height: 1.8;
    font-weight: 300;
    opacity: 0.95;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;

    @media (max-width: 768px) {
      font-size: 1.1rem;
    }

    @media (max-width: 480px) {
      font-size: 1rem;
    }
  }
`;

const Tagline = styled.div`
  font-size: 1.1rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 1rem;
  color: var(--color-primary);
  font-weight: 600;
  animation: ${fadeInUp} 1s ease-out 0.2s both;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
  animation: ${fadeInUp} 1s ease-out 0.4s both;
`;

const PrimaryButton = styled(Link)`
  padding: 1.25rem 3rem;
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 1px;
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 30px rgba(201, 168, 124, 0.4);
  display: inline-block;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    transform: translate(-50%, -50%);
    transition: width 0.6s, height 0.6s;
  }

  &:hover {
    background: var(--color-primary-dark);
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(201, 168, 124, 0.5);
  }

  &:hover::before {
    width: 300px;
    height: 300px;
  }

  @media (max-width: 480px) {
    padding: 1rem 2.5rem;
    font-size: 1rem;
    width: 100%;
  }
`;

const SecondaryButton = styled(Link)`
  padding: 1.25rem 3rem;
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 1px;
  background: transparent;
  color: white;
  border: 2px solid white;
  border-radius: 50px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-block;

  &:hover {
    background: white;
    color: var(--color-secondary);
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(255, 255, 255, 0.3);
  }

  @media (max-width: 480px) {
    padding: 1rem 2.5rem;
    font-size: 1rem;
    width: 100%;
  }
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 3rem;
  left: 50%;
  transform: translateX(-50%);
  animation: ${float} 3s ease-in-out infinite;
  cursor: pointer;
  z-index: 1;

  &::before {
    content: '↓';
    font-size: 2rem;
    color: rgba(255, 255, 255, 0.7);
  }
`;

function Hero() {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector('section');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HeroSection>
      <HeroContent>
        <Tagline>Transform Your Vision</Tagline>
        <h1>Elevate Your Living Space</h1>
        <p>
          Award-winning interior design studio specializing in creating timeless,
          sophisticated spaces that inspire and delight. Let us bring your dream home to life.
        </p>
        <ButtonGroup>
          <PrimaryButton to="/contact">Start Your Project</PrimaryButton>
          <SecondaryButton to="/portfolio">View Our Work</SecondaryButton>
        </ButtonGroup>
      </HeroContent>
      <ScrollIndicator onClick={scrollToAbout} />
    </HeroSection>
  );
}

export default Hero;