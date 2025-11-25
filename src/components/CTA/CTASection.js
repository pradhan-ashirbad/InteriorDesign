import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const CTAContainer = styled.section`
  padding: 8rem 2rem;
  background: linear-gradient(135deg, var(--color-secondary) 0%, #1a252f 100%);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -10%;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(201, 168, 124, 0.1) 0%, transparent 70%);
    border-radius: 50%;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -30%;
    left: -5%;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%);
    border-radius: 50%;
  }
`;

const Content = styled.div`
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 1;
  animation: ${fadeIn} 1s ease-out;
`;

const Title = styled.h2`
  font-size: 3.5rem;
  color: white;
  margin-bottom: 1.5rem;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }

  @media (max-width: 480px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.3rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 3rem;
  line-height: 1.6;
  font-weight: 300;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const PrimaryButton = styled(Link)`
  padding: 1.25rem 3rem;
  background: var(--color-primary);
  color: white;
  text-decoration: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-block;
  box-shadow: 0 10px 30px rgba(201, 168, 124, 0.3);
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
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(201, 168, 124, 0.4);
    background: var(--color-primary-dark);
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
  background: transparent;
  color: white;
  text-decoration: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-block;
  border: 2px solid white;

  &:hover {
    background: white;
    color: var(--color-secondary);
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(255, 255, 255, 0.2);
  }

  @media (max-width: 480px) {
    padding: 1rem 2.5rem;
    font-size: 1rem;
    width: 100%;
  }
`;

const Features = styled.div`
  display: flex;
  gap: 3rem;
  justify-content: center;
  margin-top: 4rem;
  flex-wrap: wrap;
`;

const Feature = styled.div`
  text-align: center;
  color: white;

  @media (max-width: 768px) {
    flex: 1 1 45%;
  }
`;

const FeatureIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const FeatureText = styled.p`
  font-size: 1rem;
  font-weight: 500;
  opacity: 0.9;
`;

function CTASection() {
  return (
    <CTAContainer>
      <Content>
        <Title>Ready to Transform Your Space?</Title>
        <Subtitle>
          Let's create something extraordinary together. Schedule a free consultation
          with our design experts and bring your vision to life.
        </Subtitle>
        <ButtonGroup>
          <PrimaryButton to="/contact">Get Started</PrimaryButton>
          <SecondaryButton to="/portfolio">View Portfolio</SecondaryButton>
        </ButtonGroup>
        <Features>
          <Feature>
            <FeatureIcon>📞</FeatureIcon>
            <FeatureText>Free Consultation</FeatureText>
          </Feature>
          <Feature>
            <FeatureIcon>🎨</FeatureIcon>
            <FeatureText>Custom Designs</FeatureText>
          </Feature>
          <Feature>
            <FeatureIcon>⭐</FeatureIcon>
            <FeatureText>Award Winning</FeatureText>
          </Feature>
          <Feature>
            <FeatureIcon>💯</FeatureIcon>
            <FeatureText>100% Satisfaction</FeatureText>
          </Feature>
        </Features>
      </Content>
    </CTAContainer>
  );
}

export default CTASection;
