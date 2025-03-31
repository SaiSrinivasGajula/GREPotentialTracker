import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Clock, CheckCircle, AlertCircle, Trophy, Brain, Timer, Rocket, Zap, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface QuizTimerProps {
  initialTime: number; // Time in seconds
  questionNumber: number;
  totalQuestions: number;
  onTimeUp?: () => void;
  paused?: boolean;
  successMode?: boolean;
}

// Character faces for different motivational states
const characterEmojis = {
  normal: "😊",
  thinking: "🤔",
  hurry: "😯",
  critical: "😰", 
  success: "🎉",
};

// Motivational phrases to rotate through for each state
const motivationalPhrases = {
  normal: [
    "You've got this!",
    "Take your time, think it through!",
    "You're doing great!",
    "Trust your knowledge!",
    "Steady progress wins the race!",
  ],
  hurry: [
    "Keep going, you're doing great!",
    "You're on the right track!",
    "Focus and breathe!",
    "Halfway there, stay steady!",
    "You can do this, keep going!",
  ],
  critical: [
    "Almost there, stay focused!",
    "Final push, you got this!",
    "Don't give up now!",
    "Quick, trust your instincts!",
    "Every second counts!",
  ],
  success: [
    "Well done! Moving to next question...",
    "Excellent work! Continuing...",
    "Great job! Next challenge awaits!",
    "You're crushing it! Next question...",
    "Perfect! Let's keep the momentum!",
  ]
};

export default function QuizTimer({ 
  initialTime, 
  questionNumber, 
  totalQuestions,
  onTimeUp,
  paused = false,
  successMode = false
}: QuizTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);
  const [motivationPhase, setMotivationPhase] = useState<'normal' | 'hurry' | 'critical' | 'success'>('normal');
  const [pulseEffect, setPulseEffect] = useState(false);
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [showCharacter, setShowCharacter] = useState(true);
  const timerRef = useRef<HTMLDivElement>(null);
  const prevQuestionRef = useRef(questionNumber);
  
  // Reset timer when question changes
  useEffect(() => {
    if (prevQuestionRef.current !== questionNumber) {
      setTimeRemaining(initialTime);
      setMotivationPhase('normal');
      setPulseEffect(false);
      prevQuestionRef.current = questionNumber;
    }
  }, [questionNumber, initialTime]);
  
  // Calculate percentage of time remaining
  const percentageRemaining = (timeRemaining / initialTime) * 100;
  
  // Format time as MM:SS
  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }, []);

  // Get current motivational message
  const getCurrentMessage = useCallback(() => {
    return motivationalPhrases[motivationPhase][currentPhrase % motivationalPhrases[motivationPhase].length];
  }, [motivationPhase, currentPhrase]);

  // Rotate through messages every few seconds for variety
  useEffect(() => {
    if (paused) return;
    
    const messageRotation = setInterval(() => {
      setCurrentPhrase(prev => prev + 1);
    }, 4000);
    
    return () => clearInterval(messageRotation);
  }, [paused]);

  // Update timer every second
  useEffect(() => {
    if (paused) return;
    
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 0) {
          clearInterval(timer);
          onTimeUp && onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [paused, onTimeUp]);

  // Special effects for critical moments
  useEffect(() => {
    // Pulse effect for last 15 seconds
    if (timeRemaining <= 15 && timeRemaining > 0 && !paused) {
      setPulseEffect(true);
      
      // Make the timer vibrate for urgent feeling in critical phase
      if (timeRemaining <= 10 && timerRef.current && motivationPhase === 'critical') {
        const intensity = Math.min(5, (10 - timeRemaining) / 2);
        timerRef.current.style.transform = `translate(${Math.random() * intensity - intensity/2}px, ${Math.random() * intensity - intensity/2}px)`;
      }
      
      // Character animation - blink or react based on time
      if (timeRemaining % 3 === 0) {
        setShowCharacter(false);
        setTimeout(() => setShowCharacter(true), 150);
      }
    } else {
      setPulseEffect(false);
    }
  }, [timeRemaining, paused, motivationPhase]);

  // Set motivation phase based on time remaining or success mode
  useEffect(() => {
    if (paused && successMode) {
      setMotivationPhase('success');
      return;
    }
    
    if (timeRemaining === 0 || paused) return;
    
    if (percentageRemaining <= 25) {
      setMotivationPhase('critical');
    } else if (percentageRemaining <= 50) {
      setMotivationPhase('hurry');
    } else {
      setMotivationPhase('normal');
    }
  }, [timeRemaining, percentageRemaining, paused, successMode]);

  // Determine color based on time remaining
  const getTimerColor = () => {
    if (motivationPhase === 'critical') return 'text-red-500';
    if (motivationPhase === 'hurry') return 'text-amber-500';
    if (motivationPhase === 'success') return 'text-green-500';
    return 'text-primary';
  };

  // Get background glow class based on phase
  const getBackgroundGlow = () => {
    if (motivationPhase === 'critical') return 'shadow-red-100 border-red-100';
    if (motivationPhase === 'hurry') return 'shadow-amber-100 border-amber-100';
    if (motivationPhase === 'success') return 'shadow-green-100 border-green-100';
    return 'shadow-primary/10 border-primary/10';
  };

  // Get animated icon based on the current phase
  const getIcon = () => {
    switch(motivationPhase) {
      case 'critical':
        return <Timer className="h-5 w-5 text-red-500" />;
      case 'hurry':
        return <Zap className="h-5 w-5 text-amber-500" />;
      case 'normal':
        return <Brain className="h-5 w-5 text-primary" />;
      case 'success':
        return <Trophy className="h-5 w-5 text-green-500" />;
    }
  };
  
  return (
    <motion.div 
      className={cn(
        "bg-white rounded-lg shadow-md border p-5 mb-6 transition-all",
        pulseEffect && 'shadow-lg',
        getBackgroundGlow()
      )}
      animate={{ 
        boxShadow: pulseEffect ? [
          "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
          "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
          "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
        ] : "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" 
      }}
      transition={{ repeat: pulseEffect ? Infinity : 0, duration: 1.5 }}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <motion.div
            animate={{ 
              scale: motivationPhase === 'critical' ? [1, 1.2, 1] : 1,
              rotate: motivationPhase === 'critical' ? [-5, 5, -5, 0] : 0,
            }}
            transition={{ 
              repeat: motivationPhase === 'critical' ? Infinity : 0, 
              duration: 0.5 
            }}
          >
            <Clock className={cn("h-5 w-5", getTimerColor())} />
          </motion.div>
          <span className="text-gray-700 font-medium">
            Question {questionNumber} of {totalQuestions}
          </span>
        </div>
        
        <motion.div 
          ref={timerRef}
          className={cn(
            "text-xl font-bold flex items-center gap-1.5",
            getTimerColor(),
            motivationPhase === 'critical' && "drop-shadow"
          )}
          animate={{ 
            scale: (timeRemaining <= 10 && timeRemaining > 0) ? [1, 1.15, 1] : 1,
            opacity: (timeRemaining <= 5 && timeRemaining > 0) ? [1, 0.7, 1] : 1,
          }}
          transition={{ 
            repeat: (timeRemaining <= 10 && timeRemaining > 0) ? Infinity : 0, 
            duration: 0.5 
          }}
        >
          {formatTime(timeRemaining)}
          
          {/* Animated character emoji */}
          <AnimatePresence mode="wait">
            {showCharacter && (
              <motion.span 
                className="inline-block ml-1 text-lg"
                initial={{ opacity: 0, scale: 0.5, y: 5 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 5 }}
                key={`${motivationPhase}-${timeRemaining % 5}`}
              >
                {characterEmojis[motivationPhase]}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Progress bar with dynamic effects */}
      <div className="w-full bg-gray-200 rounded-full h-3 mb-3 overflow-hidden">
        <motion.div 
          className={cn(
            "h-3 rounded-full relative",
            motivationPhase === 'critical' ? "bg-red-500" : 
            motivationPhase === 'hurry' ? "bg-amber-500" : 
            motivationPhase === 'success' ? "bg-green-500" : 
            "bg-primary"
          )}
          style={{ width: successMode ? '100%' : `${percentageRemaining}%` }}
          animate={{ 
            width: successMode ? '100%' : `${percentageRemaining}%`,
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Pulse effect on progress bar for critical phase */}
          {motivationPhase === 'critical' && (
            <motion.div 
              className="absolute inset-0 bg-white/30"
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
            />
          )}
          
          {/* Little dot that travels along the progress bar */}
          {percentageRemaining > 5 && (
            <motion.div 
              className={cn(
                "absolute top-0 right-0 h-3 w-3 rounded-full bg-white/80",
                motivationPhase === 'critical' && "animate-pulse"
              )}
              animate={{ 
                boxShadow: [
                  "0 0 0 0 rgba(255, 255, 255, 0.7)",
                  "0 0 0 4px rgba(255, 255, 255, 0)",
                  "0 0 0 0 rgba(255, 255, 255, 0.7)",
                ]
              }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          )}
        </motion.div>
      </div>

      {/* Motivational message with animated icon */}
      <div className="flex items-center gap-2 mt-4">
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: motivationPhase === 'critical' ? [-5, 5, -5, 0] : 0
          }}
          transition={{ 
            repeat: Infinity, 
            duration: motivationPhase === 'critical' ? 0.3 : 1.5,
            repeatType: "loop"
          }}
          className={cn(
            "p-1.5 rounded-full flex items-center justify-center",
            motivationPhase === 'critical' ? "bg-red-100" : 
            motivationPhase === 'hurry' ? "bg-amber-100" : 
            motivationPhase === 'success' ? "bg-green-100" : 
            "bg-primary/10"
          )}
        >
          {getIcon()}
        </motion.div>
        
        <motion.div className="relative overflow-hidden h-6">
          <AnimatePresence mode="wait">
            <motion.p 
              className={cn(
                "text-sm font-medium absolute",
                motivationPhase === 'critical' ? "text-red-500" : 
                motivationPhase === 'hurry' ? "text-amber-500" : 
                motivationPhase === 'success' ? "text-green-500" : 
                "text-primary"
              )}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              key={`${motivationPhase}-${currentPhrase}`}
            >
              {getCurrentMessage()}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </div>
      
      {/* Special indicator for critical phase - time warning */}
      {motivationPhase === 'critical' && (
        <motion.div 
          className="flex items-center justify-center mt-3 gap-1 text-xs text-red-500 font-medium"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
          >
            <AlertCircle className="h-3.5 w-3.5" />
          </motion.div>
          Time is running out! Select an answer quickly!
        </motion.div>
      )}
    </motion.div>
  );
}