import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const CarouselSection = styled.section`
  padding: 6rem 2rem;
  background: linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-bg-light) 100%);
  position: relative;
  overflow: hidden;

  &::before {
    content: '"';
    position: absolute;
    top: 2rem;
    left: 5%;
    font-size: 15rem;
    font-family: var(--font-heading);
    color: rgba(201, 168, 124, 0.1);
    line-height: 1;
  }
`;

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const Title = styled.h2`
  text-align: center;
  font-size: 3rem;
  margin-bottom: 3rem;
  color: var(--color-secondary);
  animation: ${fadeIn} 0.8s ease-out;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const CarouselContainer = styled.div`
  position: relative;
  min-height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const TestimonialCard = styled.div`
  background: white;
  padding: 3rem;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  text-align: center;
  opacity: ${props => props.active ? 1 : 0};
  transform: ${props => props.active ? 'scale(1)' : 'scale(0.9)'};
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  position: ${props => props.active ? 'relative' : 'absolute'};
  width: 100%;
  max-width: 800px;

  @media (max-width: 768px) {
    padding: 2rem;
  }
`;

const TestimonialText = styled.p`
  font-size: 1.25rem;
  line-height: 1.8;
  color: var(--color-text);
  margin-bottom: 2rem;
  font-style: italic;
  font-weight: 300;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const AuthorInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
`;

const AuthorImage = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid var(--color-primary);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const AuthorDetails = styled.div`
  text-align: left;
`;

const AuthorName = styled.h4`
  font-size: 1.1rem;
  color: var(--color-secondary);
  margin-bottom: 0.25rem;
`;

const AuthorRole = styled.p`
  font-size: 0.9rem;
  color: var(--color-text-light);
`;

const Rating = styled.div`
  display: flex;
  gap: 0.25rem;
  justify-content: center;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  color: var(--color-accent);
`;

const NavigationButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 3rem;
`;

const NavButton = styled.button`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 2px solid var(--color-primary);
  background: ${props => props.active ? 'var(--color-primary)' : 'white'};
  color: ${props => props.active ? 'white' : 'var(--color-primary)'};
  cursor: pointer;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;

  &:hover {
    background: var(--color-primary);
    color: white;
    transform: scale(1.1);
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    &:hover {
      transform: scale(1);
    }
  }
`;

const Dots = styled.div`
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  margin-top: 2rem;
`;

const Dot = styled.button`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background: ${props => props.active ? 'var(--color-primary)' : 'rgba(201, 168, 124, 0.3)'};
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;

  &:hover {
    background: var(--color-primary);
    transform: scale(1.2);
  }
`;

function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      text: "Working with this team transformed our home beyond our wildest dreams. Their attention to detail and creative vision brought our space to life in ways we never imagined possible.",
      author: "Sarah Johnson",
      role: "Homeowner, Manhattan",
      image: "https://randomuser.me/api/portraits/women/32.jpg",
      rating: 5
    },
    {
      id: 2,
      text: "The professionalism and expertise displayed throughout the project was outstanding. They managed to blend functionality with aesthetics perfectly, creating a space that's both beautiful and practical.",
      author: "Michael Chen",
      role: "CEO, Tech Startup",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      rating: 5
    },
    {
      id: 3,
      text: "From concept to completion, the experience was seamless. The team listened to our needs and delivered a design that exceeded expectations. Our office space is now the envy of our clients!",
      author: "Emily Rodriguez",
      role: "Business Owner",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 5
    },
    {
      id: 4,
      text: "Incredible work! They took our dated apartment and turned it into a modern masterpiece. The design is timeless and the quality of work is exceptional. Highly recommend!",
      author: "David Thompson",
      role: "Architect",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      rating: 5
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleDotClick = (index) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  return (
    <CarouselSection>
      <Container>
        <Title>What Our Clients Say</Title>
        <CarouselContainer>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} active={index === currentIndex}>
              <Rating>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </Rating>
              <TestimonialText>"{testimonial.text}"</TestimonialText>
              <AuthorInfo>
                <AuthorImage>
                  <img src={testimonial.image} alt={testimonial.author} />
                </AuthorImage>
                <AuthorDetails>
                  <AuthorName>{testimonial.author}</AuthorName>
                  <AuthorRole>{testimonial.role}</AuthorRole>
                </AuthorDetails>
              </AuthorInfo>
            </TestimonialCard>
          ))}
        </CarouselContainer>
        <NavigationButtons>
          <NavButton onClick={handlePrev}>‹</NavButton>
          <NavButton onClick={handleNext}>›</NavButton>
        </NavigationButtons>
        <Dots>
          {testimonials.map((_, index) => (
            <Dot
              key={index}
              active={index === currentIndex}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </Dots>
      </Container>
    </CarouselSection>
  );
}

export default TestimonialsCarousel;
