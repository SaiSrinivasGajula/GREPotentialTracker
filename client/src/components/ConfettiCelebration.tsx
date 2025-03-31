import { useState, useEffect } from 'react';
import ReactConfetti from 'react-confetti';

interface ConfettiCelebrationProps {
  active: boolean;
  duration?: number; // in milliseconds
}

export default function ConfettiCelebration({ 
  active,
  duration = 5000 
}: ConfettiCelebrationProps) {
  const [isActive, setIsActive] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({ 
    width: window.innerWidth, 
    height: window.innerHeight 
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (active) {
      setIsActive(true);
      const timer = setTimeout(() => {
        setIsActive(false);
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [active, duration]);

  if (!isActive) return null;

  return (
    <ReactConfetti
      width={windowDimensions.width}
      height={windowDimensions.height}
      recycle={false}
      numberOfPieces={500}
      gravity={0.2}
      colors={['#6200ea', '#3700b3', '#30009c', '#bb86fc', '#3a0ca3', '#4361ee', '#fff', '#f9c74f']}
      tweenDuration={5000}
    />
  );
}