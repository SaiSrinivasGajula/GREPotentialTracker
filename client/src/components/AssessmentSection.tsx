import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { questions, calculateScore } from "@/lib/questions";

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
  const totalQuestions = questions.length;
  
  // Update progress
  const progressPercentage = (currentQuestion / totalQuestions) * 100;
  
  // Handle answer selection
  const handleAnswerChange = (value: string) => {
    setUserAnswers({
      ...userAnswers,
      [`question-${currentQuestion}`]: value
    });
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
      // Complete the assessment
      const scores = calculateScore(userAnswers);
      onComplete(userAnswers, scores);
    }
  };
  
  // Get current question
  const question = questions[currentQuestion - 1];
  const currentAnswer = userAnswers[`question-${currentQuestion}`] || "";
  
  return (
    <section className="py-12 bg-gray-50 transition-all duration-500">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">
                Question {currentQuestion} of {totalQuestions}
              </span>
              <span className="text-sm font-medium text-primary">
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <Progress value={progressPercentage} className="h-2.5" />
          </div>
          
          {/* Question Container */}
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
            <h3 className="text-xl font-semibold mb-4">{question.title}</h3>
            <p className="mb-6">{question.text}</p>
            
            <RadioGroup 
              value={currentAnswer} 
              onValueChange={handleAnswerChange}
              className="space-y-3"
            >
              {question.options.map((option, idx) => (
                <div 
                  key={idx} 
                  className="flex items-start p-4 border border-gray-200 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors"
                  onClick={() => handleAnswerChange(option.value)}
                >
                  <RadioGroupItem 
                    value={option.value} 
                    id={`option-${idx}`} 
                    className="mt-1 mr-3"
                  />
                  <Label 
                    htmlFor={`option-${idx}`}
                    className="cursor-pointer flex-1"
                  >
                    {option.text}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          
          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 1}
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-500 bg-white font-medium disabled:opacity-50"
            >
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={!currentAnswer}
              className="px-6 py-2 bg-primary text-white rounded-md font-medium hover:bg-blue-600 disabled:opacity-50"
            >
              {currentQuestion === totalQuestions ? "Finish" : "Next"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
