import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { questions, calculateScore } from "@/lib/questions";
import { ArrowLeft, ArrowRight, CheckCircle2, Timer } from "lucide-react";
import ConfettiCelebration from "./ConfettiCelebration";
import QuizTimer from "./QuizTimer";
import { motion } from "framer-motion";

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
  const [timerSuccessMode, setTimerSuccessMode] = useState(false);
  const [timePerQuestion] = useState(60);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showCompletionMascot, setShowCompletionMascot] = useState(false);
  const totalQuestions = questions.length;
  
  const progressPercentage = (currentQuestion / totalQuestions) * 100;
  
  // Handle timer completion
  const handleTimeUp = () => {
    if (!userAnswers[`question-${currentQuestion}`]) {
      const defaultAnswer = questions[currentQuestion - 1].options[0].value;
      setUserAnswers({
        ...userAnswers,
        [`question-${currentQuestion}`]: defaultAnswer
      });
    }
    
    setTimerPaused(true);
    
    setTimeout(() => {
      if (currentQuestion < totalQuestions) {
        setCurrentQuestion(currentQuestion + 1);
        setTimerPaused(false);
        setTimerSuccessMode(false);
      } else {
        finishAssessment();
      }
    }, 1000);
  };
  
  const finishAssessment = () => {
    setShowConfetti(true);
    setShowCompletionMascot(true);
    
    setTimeout(() => {
      setShowCompletionMascot(true);
    }, 500);
    
    const completionTime = Math.floor((Date.now() - startTime) / 1000);
    const scores = calculateScore(userAnswers);
    
    setTimeout(() => {
      setShowCompletionMascot(false);
      setTimeout(() => {
        onComplete(userAnswers, scores);
      }, 500);
    }, 3000);
  };
  
  const handleAnswerChange = (value: string) => {
    setUserAnswers({
      ...userAnswers,
      [`question-${currentQuestion}`]: value
    });
    
    setTimerPaused(true);
    setTimerSuccessMode(true);
    
    setTimeout(() => {
      if (currentQuestion < totalQuestions) {
        setCurrentQuestion(currentQuestion + 1);
        setTimerPaused(false);
        setTimerSuccessMode(false);
      } else {
        finishAssessment();
      }
    }, 1200);
  };
  
  const question = questions[currentQuestion - 1];
  const currentAnswer = userAnswers[`question-${currentQuestion}`] || "";

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-8 flex items-center">
      <ConfettiCelebration active={showConfetti} duration={3000} />
      
      {/* Completion Modal */}
      {showCompletionMascot && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <motion.div 
            initial={{ scale: 0.5, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 15, stiffness: 300 }}
            className="bg-white rounded-3xl p-8 max-w-md mx-auto shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-primary/10 to-purple-100" />
            
            <div className="relative z-10 text-center space-y-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                className="mx-auto w-24 h-24 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-lg"
              >
                <CheckCircle2 className="h-12 w-12 text-white" />
              </motion.div>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="text-3xl font-bold text-slate-800 mb-2">Assessment Complete!</h3>
                <p className="text-slate-600 text-lg">
                  Calculating your personalized GRE score...
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
      
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Progress Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg border border-white/50"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">{currentQuestion}</span>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-800">
                  {question.type === "quantitative" ? "Quantitative" : "Verbal"} Reasoning
                </h2>
                <p className="text-slate-600">Question {currentQuestion} of {totalQuestions}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{Math.round(progressPercentage)}%</div>
              <div className="text-sm text-slate-600">Complete</div>
            </div>
          </div>
          
          <div className="relative">
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-primary to-purple-600 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
            <div className="absolute top-0 left-0 h-3 w-full bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full" />
          </div>
        </motion.div>

        {/* Timer */}
        <QuizTimer
          initialTime={timePerQuestion}
          questionNumber={currentQuestion}
          totalQuestions={totalQuestions}
          onTimeUp={handleTimeUp}
          paused={timerPaused}
          successMode={timerSuccessMode}
        />
        
        {/* Main Question Card */}
        <motion.div 
          key={currentQuestion}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 overflow-hidden"
        >
          {/* Question Header */}
          <div className="bg-gradient-to-r from-primary/5 to-purple-50 p-8 border-b border-gray-100">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-bold text-slate-800 mb-2"
            >
              {question.title}
            </motion.h3>
          </div>
          
          {/* Question Content */}
          <div className="p-8">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-slate-700 mb-8 text-lg leading-relaxed"
            >
              {question.text}
            </motion.p>
            
            {/* Answer Options */}
            <RadioGroup 
              value={currentAnswer} 
              onValueChange={handleAnswerChange}
              className="space-y-4"
            >
              {question.options.map((option, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                  className={`group relative flex items-center p-6 border-2 rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    currentAnswer === option.value 
                      ? 'border-primary bg-gradient-to-r from-primary/10 to-purple-50 shadow-lg' 
                      : 'border-slate-200 hover:border-primary/50 hover:bg-slate-50'
                  }`}
                  onClick={() => handleAnswerChange(option.value)}
                  whileHover={{ scale: 1.01, y: -2 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <RadioGroupItem 
                    value={option.value} 
                    id={`option-${idx}`} 
                    className="mr-4 scale-125"
                  />
                  <Label 
                    htmlFor={`option-${idx}`}
                    className="cursor-pointer flex-1 font-medium text-slate-700 text-lg"
                  >
                    {option.text}
                  </Label>
                  
                  {currentAnswer === option.value && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </motion.div>
                  )}
                  
                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              ))}
            </RadioGroup>
          </div>
        </motion.div>
      </div>
    </section>
  );
}