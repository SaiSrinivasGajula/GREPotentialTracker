import React, { useState, useEffect, useCallback } from 'react';
import { Clock, CheckCircle, AlertCircle, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface QuizTimerProps {
  initialTime: number; // Time in seconds
  questionNumber: number;
  totalQuestions: number;
  onTimeUp?: () => void;
  paused?: boolean;
}

export default function QuizTimer({ 
  initialTime, 
  questionNumber, 
  totalQuestions,
  onTimeUp,
  paused = false
}: QuizTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);
  const [motivationPhase, setMotivationPhase] = useState<'normal' | 'hurry' | 'critical' | 'success'>('normal');
  
  // Calculate percentage of time remaining
  const percentageRemaining = (timeRemaining / initialTime) * 100;
  
  // Format time as MM:SS
  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }, []);

  // Messages based on time state
  const messages = {
    normal: "You've got this!",
    hurry: "Keep going, you're doing great!",
    critical: "Almost there, stay focused!",
    success: "Well done! Moving to next question..."
  };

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

  // Set motivation phase based on time remaining
  useEffect(() => {
    if (timeRemaining === 0) return;
    
    if (percentageRemaining <= 25) {
      setMotivationPhase('critical');
    } else if (percentageRemaining <= 50) {
      setMotivationPhase('hurry');
    } else {
      setMotivationPhase('normal');
    }
  }, [timeRemaining, percentageRemaining]);

  // Determine color based on time remaining
  const getTimerColor = () => {
    if (motivationPhase === 'critical') return 'text-red-500';
    if (motivationPhase === 'hurry') return 'text-amber-500';
    if (motivationPhase === 'success') return 'text-green-500';
    return 'text-primary';
  };

  // Show success animation briefly before moving to next question
  const showSuccess = () => {
    setMotivationPhase('success');
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-100 p-5 mb-6">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Clock className={cn("h-5 w-5", getTimerColor())} />
          <span className="text-gray-700 font-medium">
            Question {questionNumber} of {totalQuestions}
          </span>
        </div>
        <motion.div 
          className={cn("text-xl font-bold", getTimerColor())}
          animate={{ scale: timeRemaining <= 10 && timeRemaining > 0 ? [1, 1.1, 1] : 1 }}
          transition={{ repeat: timeRemaining <= 10 && timeRemaining > 0 ? Infinity : 0, duration: 0.5 }}
        >
          {formatTime(timeRemaining)}
        </motion.div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-3">
        <motion.div 
          className={cn(
            "h-2.5 rounded-full",
            motivationPhase === 'critical' ? "bg-red-500" : 
            motivationPhase === 'hurry' ? "bg-amber-500" : 
            motivationPhase === 'success' ? "bg-green-500" : 
            "bg-primary"
          )}
          style={{ width: `${percentageRemaining}%` }}
          animate={{ 
            width: `${percentageRemaining}%`,
          }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Motivational message */}
      <div className="flex items-center gap-2 mt-3">
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: motivationPhase === 'critical' ? [-2, 2, -2, 0] : 0
          }}
          transition={{ 
            repeat: motivationPhase === 'critical' ? Infinity : 0, 
            duration: motivationPhase === 'critical' ? 0.3 : 0.5,
            repeatType: "loop"
          }}
        >
          {motivationPhase === 'critical' && <AlertCircle className="h-5 w-5 text-red-500" />}
          {motivationPhase === 'hurry' && <Clock className="h-5 w-5 text-amber-500" />}
          {motivationPhase === 'normal' && <CheckCircle className="h-5 w-5 text-primary" />}
          {motivationPhase === 'success' && <Trophy className="h-5 w-5 text-green-500" />}
        </motion.div>
        <motion.p 
          className={cn(
            "text-sm font-medium",
            motivationPhase === 'critical' ? "text-red-500" : 
            motivationPhase === 'hurry' ? "text-amber-500" : 
            motivationPhase === 'success' ? "text-green-500" : 
            "text-primary"
          )}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          key={motivationPhase}
        >
          {messages[motivationPhase]}
        </motion.p>
      </div>
    </div>
  );
}