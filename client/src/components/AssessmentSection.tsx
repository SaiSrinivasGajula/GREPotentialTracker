import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { questions, calculateScore } from "@/lib/questions";
import { CheckCircle2, Timer, Brain, TrendingUp } from "lucide-react";
import ConfettiCelebration from "./ConfettiCelebration";
import QuizTimer from "./QuizTimer";
import { motion, AnimatePresence } from "framer-motion";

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
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const totalQuestions = questions.length;
  
  const progressPercentage = (currentQuestion / totalQuestions) * 100;
  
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
    setShowCompletionModal(true);
    
    const scores = calculateScore(userAnswers);
    
    setTimeout(() => {
      setShowCompletionModal(false);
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
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12 flex items-center">
      <ConfettiCelebration active={showConfetti} duration={3000} />
      
      {/* Completion Modal */}
      <AnimatePresence>
        {showCompletionModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl p-10 max-w-md mx-auto shadow-2xl border border-slate-200"
            >
              <div className="text-center space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="mx-auto w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-lg"
                >
                  <CheckCircle2 className="h-10 w-10 text-white" />
                </motion.div>
                
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">Assessment Complete!</h3>
                  <p className="text-slate-600">
                    Calculating your personalized GRE score and study recommendations...
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Progress Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg border border-slate-200/50"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-lg">{currentQuestion}</span>
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                  <Brain className="w-3 h-3 text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {question.type === "quantitative" ? "Quantitative" : "Verbal"} Reasoning
                </h2>
                <p className="text-slate-600 font-medium">Question {currentQuestion} of {totalQuestions}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">{Math.round(progressPercentage)}%</div>
              <div className="text-sm text-slate-600 font-medium">Progress</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="relative">
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-blue-600 to-indigo-700 rounded-full relative"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              </motion.div>
            </div>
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
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentQuestion}
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -40, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-200/50 overflow-hidden"
          >
            {/* Question Header */}
            <div className="bg-gradient-to-r from-slate-50 to-blue-50/50 p-8 border-b border-slate-200/50">
              <motion.h3 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-2xl font-bold text-slate-900 mb-2"
              >
                {question.title}
              </motion.h3>
            </div>
            
            {/* Question Content */}
            <div className="p-8">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <p className="text-slate-700 text-lg leading-relaxed font-medium">
                  {question.text}
                </p>
              </motion.div>
              
              {/* Answer Options */}
              <RadioGroup 
                value={currentAnswer} 
                onValueChange={handleAnswerChange}
                className="space-y-4"
              >
                {question.options.map((option, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className={`group relative flex items-center p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                      currentAnswer === option.value 
                        ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-lg shadow-blue-100' 
                        : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                    }`}
                    onClick={() => handleAnswerChange(option.value)}
                    whileHover={{ scale: 1.01, y: -1 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <RadioGroupItem 
                      value={option.value} 
                      id={`option-${idx}`} 
                      className="mr-4 scale-110"
                    />
                    <Label 
                      htmlFor={`option-${idx}`}
                      className="cursor-pointer flex-1 font-medium text-slate-800 text-lg leading-relaxed"
                    >
                      {option.text}
                    </Label>
                    
                    {currentAnswer === option.value && (
                      <motion.div
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                        className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-lg"
                      >
                        <CheckCircle2 className="h-5 w-5 text-white" />
                      </motion.div>
                    )}
                    
                    {/* Subtle hover effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                ))}
              </RadioGroup>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}