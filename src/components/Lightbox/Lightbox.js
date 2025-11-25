import React, { useEffect } from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.95);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: ${fadeIn} 0.3s ease-out;
  cursor: zoom-out;
`;

const LightboxContainer = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-width: 90vw;
  max-height: 90vh;
  animation: ${slideIn} 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: default;
`;

const Image = styled.img`
  max-width: 100%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
`;

const CloseButton = styled.button`
  position: fixed;
  top: 2rem;
  right: 2rem;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 10001;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: rotate(90deg);
  }
`;

const NavButton = styled.button`
  position: fixed;
  top: 50%;
  ${props => props.direction === 'prev' ? 'left: 2rem;' : 'right: 2rem;'}
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 10001;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-50%) scale(1.1);
  }

  @media (max-width: 768px) {
    ${props => props.direction === 'prev' ? 'left: 1rem;' : 'right: 1rem;'}
  }
`;

const ImageInfo = styled.div`
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  padding: 1rem 2rem;
  border-radius: 50px;
  color: white;
  text-align: center;
  z-index: 10001;

  h3 {
    font-size: 1.2rem;
    margin-bottom: 0.25rem;
    color: white;
  }

  p {
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.7);
    margin: 0;
  }
`;

const Counter = styled.div`
  position: fixed;
  top: 2rem;
  left: 2rem;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(10px);
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  color: white;
  font-size: 0.9rem;
  z-index: 10001;
`;

function Lightbox({ image, onClose, onNext, onPrev, currentIndex, totalImages }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNext) onNext();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, onNext, onPrev]);

  if (!image) return null;

  return (
    <Overlay onClick={onClose}>
      <CloseButton onClick={onClose}>×</CloseButton>

      {currentIndex !== undefined && totalImages !== undefined && (
        <Counter>
          {currentIndex + 1} / {totalImages}
        </Counter>
      )}

      {onPrev && (
        <NavButton
          direction="prev"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
        >
          ‹
        </NavButton>
      )}

      <LightboxContainer onClick={(e) => e.stopPropagation()}>
        <Image src={image.url || image.image} alt={image.title} />
      </LightboxContainer>

      {onNext && (
        <NavButton
          direction="next"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
        >
          ›
        </NavButton>
      )}

      {image.title && (
        <ImageInfo>
          <h3>{image.title}</h3>
          {image.description && <p>{image.description}</p>}
        </ImageInfo>
      )}
    </Overlay>
  );
}

export default Lightbox;
