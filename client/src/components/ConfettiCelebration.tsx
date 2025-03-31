import { useState, useEffect } from 'react';
import ReactConfetti from 'react-confetti';
import { motion, AnimatePresence } from 'framer-motion';

interface ConfettiCelebrationProps {
  active: boolean;
  duration?: number; // in milliseconds
}

export default function ConfettiCelebration({ 
  active,
  duration = 5000 
}: ConfettiCelebrationProps) {
  const [isActive, setIsActive] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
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
      
      // Show congratulations message after a short delay
      setTimeout(() => {
        setShowMessage(true);
      }, 300);
      
      // Hide everything after the duration
      const timer = setTimeout(() => {
        setShowMessage(false);
        setTimeout(() => {
          setIsActive(false);
        }, 500);
      }, duration);
      
      return () => clearTimeout(timer);
    }
  }, [active, duration]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <ReactConfetti
        width={windowDimensions.width}
        height={windowDimensions.height}
        recycle={false}
        numberOfPieces={600}
        gravity={0.15}
        colors={[
          '#6200ea', '#3700b3', '#30009c', '#bb86fc', 
          '#3a0ca3', '#4361ee', '#fff', '#f9c74f',
          '#10b981', '#6366f1', '#ec4899', '#f97316'
        ]}
        tweenDuration={5000}
        initialVelocityY={15}
        confettiSource={{
          x: windowDimensions.width / 2,
          y: windowDimensions.height / 8,
          w: 0,
          h: 0
        }}
      />
      
      <AnimatePresence>
        {showMessage && (
          <motion.div 
            className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center"
            initial={{ opacity: 0, scale: 0.5, y: -50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ 
              type: "spring", 
              damping: 15, 
              stiffness: 300 
            }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-white text-shadow mb-2"
              animate={{ 
                scale: [1, 1.05, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "loop"
              }}
            >
              Great Job!
            </motion.h2>
            <motion.p 
              className="text-xl md:text-2xl text-white text-shadow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Your GRE assessment is complete
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Dark overlay */}
      <AnimatePresence>
        {showMessage && (
          <motion.div 
            className="absolute inset-0 bg-black pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}