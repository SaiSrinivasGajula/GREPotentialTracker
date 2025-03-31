import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { questions, calculateScore } from "@/lib/questions";
import { ArrowLeft, ArrowRight, CheckCircle2, Timer } from "lucide-react";
import AnimatedProgressTracker from "./AnimatedProgressTracker";
import ConfettiCelebration from "./ConfettiCelebration";
import QuizTimer from "./QuizTimer";
import { motion } from "framer-motion";
import fjMascotPath from "@assets/fj_mascot.png";

interface AssessmentSectionProps {
  onComplete: (answers: Record<string, string>, scores: { 
    quantitative: number, 
    verbal: number, 
    total: number 
  }) => void;
}

export default function AssessmentSection({ onComplete }: AssessmentSectionProps) {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showConfetti, setShowConfetti] = useState(false);
  const [startTime] = useState<number>(Date.now());
  const [timerPaused, setTimerPaused] = useState(false);
  const [timePerQuestion] = useState(90); // 90 seconds per question
  const [progressSteps, setProgressSteps] = useState<Array<{
    id: number;
    status: "completed" | "current" | "upcoming" | "incorrect";
    type: "quantitative" | "verbal";
  }>>([]);
  const totalQuestions = questions.length;
  
  // Initialize progress steps
  useEffect(() => {
    const steps = questions.map((q, index) => ({
      id: index + 1,
      status: index + 1 === currentQuestion 
        ? "current" as const 
        : "upcoming" as const,
      type: q.type
    }));
    setProgressSteps(steps);
  }, []);
  
  // Update progress steps when current question changes - now only showing progress, not correctness
  useEffect(() => {
    if (progressSteps.length === 0) return;
    
    setProgressSteps(prev => 
      prev.map(step => {
        if (step.id < currentQuestion) {
          // Mark as completed without showing correctness
          return { ...step, status: "completed" };
        } else if (step.id === currentQuestion) {
          return { ...step, status: "current" };
        } else {
          return { ...step, status: "upcoming" };
        }
      })
    );
  }, [currentQuestion]);
  
  // Update progress
  const progressPercentage = (currentQuestion / totalQuestions) * 100;
  
  // Handle timer completion
  const handleTimeUp = () => {
    // If no answer selected, pick the first option as default
    if (!userAnswers[`question-${currentQuestion}`]) {
      const defaultAnswer = questions[currentQuestion - 1].options[0].value;
      setUserAnswers({
        ...userAnswers,
        [`question-${currentQuestion}`]: defaultAnswer
      });
    }
    
    // Pause the timer
    setTimerPaused(true);
    
    // Move to next question after a brief pause
    setTimeout(() => {
      if (currentQuestion < totalQuestions) {
        setCurrentQuestion(currentQuestion + 1);
        setTimerPaused(false);
      } else {
        finishAssessment();
      }
    }, 500);
  };
  
  // State for showing mascot completion animation
  const [showCompletionMascot, setShowCompletionMascot] = useState(false);
  
  // Finish assessment and show results
  const finishAssessment = () => {
    // Show confetti celebration
    setShowConfetti(true);
    
    // Show mascot animation
    setShowCompletionMascot(true);
    
    // Calculate completion time in seconds
    const completionTime = Math.floor((Date.now() - startTime) / 1000);
    
    // Complete the assessment
    const scores = calculateScore(userAnswers);
    
    // Send results after a delay to allow animations to complete
    setTimeout(() => {
      setShowCompletionMascot(false);
      setTimeout(() => {
        onComplete(userAnswers, scores);
      }, 500);
    }, 2000);
  };
  
  // Handle answer selection with auto-submit
  const handleAnswerChange = (value: string) => {
    // Update answers
    setUserAnswers({
      ...userAnswers,
      [`question-${currentQuestion}`]: value
    });
    
    // Pause the timer
    setTimerPaused(true);
    
    // Auto proceed to next question after a short delay
    setTimeout(() => {
      if (currentQuestion < totalQuestions) {
        setCurrentQuestion(currentQuestion + 1);
        setTimerPaused(false);
      } else {
        finishAssessment();
      }
    }, 800); // Delay to show the selected answer before proceeding
  };
  
  // Handle navigation
  const handlePrevious = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };
  
  const handleNext = () => {
    if (currentQuestion < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      finishAssessment();
    }
  };
  
  // Get current question
  const question = questions[currentQuestion - 1];
  const currentAnswer = userAnswers[`question-${currentQuestion}`] || "";
  
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white min-h-[80vh] flex items-center">
      {/* Confetti Celebration */}
      <ConfettiCelebration active={showConfetti} duration={3000} />
      
      {/* Mascot Completion Modal */}
      {showCompletionMascot && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", damping: 12 }}
            className="bg-white rounded-2xl p-8 max-w-md shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-24 bg-primary/10 rounded-t-2xl" />
            
            <div className="flex flex-col items-center relative z-10">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-4"
              >
                <img 
                  src={fjMascotPath} 
                  alt="Foreign Jaoo Mascot" 
                  className="h-40 w-40 object-contain" 
                />
              </motion.div>
              
              <motion.h3
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-2xl font-bold text-center text-gray-800 mb-4 font-styrene"
              >
                Excellent Work!
              </motion.h3>
              
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-lg text-center text-gray-600 font-styrene"
              >
                Your GRE assessment is complete. We're calculating your personalized score now...
              </motion.p>
            </div>
          </motion.div>
        </div>
      )}
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Animated Progress Tracker */}
          <AnimatedProgressTracker 
            steps={progressSteps} 
            currentStep={currentQuestion} 
          />
          
          {/* Quiz Timer with motivational animations */}
          <QuizTimer
            initialTime={timePerQuestion}
            questionNumber={currentQuestion}
            totalQuestions={totalQuestions}
            onTimeUp={handleTimeUp}
            paused={timerPaused}
          />
          
          {/* Progress Bar and Question Type */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mr-2">
                  {question.type === "quantitative" ? "Quantitative" : "Verbal"} Reasoning
                </span>
                <span className="text-sm font-medium text-gray-600">
                  Question {currentQuestion} of {totalQuestions}
                </span>
              </div>
              <span className="text-sm font-medium text-primary">
                {Math.round(progressPercentage)}% Complete
              </span>
            </div>
            <Progress value={progressPercentage} className="h-3 bg-gray-100" />
          </div>
          
          {/* Question Container */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden mb-8">
            <div className="bg-primary/5 px-8 py-4 border-b border-gray-100">
              <h3 className="text-xl font-semibold text-gray-800">{question.title}</h3>
            </div>
            
            <div className="p-8">
              <p className="text-gray-700 mb-8 text-lg">{question.text}</p>
              
              <RadioGroup 
                value={currentAnswer} 
                onValueChange={handleAnswerChange}
                className="space-y-4"
              >
                {question.options.map((option, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-center p-4 border ${currentAnswer === option.value ? 'border-primary bg-primary/5' : 'border-gray-200'} rounded-lg hover:border-primary/50 hover:bg-gray-50 cursor-pointer transition-all duration-200`}
                    onClick={() => handleAnswerChange(option.value)}
                  >
                    <RadioGroupItem 
                      value={option.value} 
                      id={`option-${idx}`} 
                      className="mr-4"
                    />
                    <Label 
                      htmlFor={`option-${idx}`}
                      className="cursor-pointer flex-1 font-medium text-gray-700"
                    >
                      {option.text}
                    </Label>
                    {currentAnswer === option.value && (
                      <CheckCircle2 className="h-5 w-5 text-primary ml-2" />
                    )}
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
          
          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 1}
              className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 bg-white font-medium hover:bg-gray-50 disabled:opacity-50 flex items-center gap-2 transition-all"
            >
              <ArrowLeft className="h-4 w-4" /> Previous
            </Button>
            <div className="text-sm text-gray-500 italic">
              Select an answer to continue automatically
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
