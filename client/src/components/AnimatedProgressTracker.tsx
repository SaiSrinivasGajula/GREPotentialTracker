import { motion } from "framer-motion";
import { Check, X, Circle } from "lucide-react";

interface ProgressStep {
  id: number;
  status: "completed" | "current" | "upcoming" | "incorrect";
  type: "quantitative" | "verbal";
}

interface AnimatedProgressTrackerProps {
  steps: ProgressStep[];
  currentStep: number;
}

export default function AnimatedProgressTracker({ 
  steps, 
  currentStep 
}: AnimatedProgressTrackerProps) {
  return (
    <div className="w-full py-6 mb-4">
      <div className="flex flex-col items-center">
        <div className="relative flex items-center justify-between w-full max-w-3xl">
          {/* Progress line */}
          <div className="absolute h-1.5 bg-gray-200 w-full top-1/2 transform -translate-y-1/2 z-0 rounded-full"></div>
          
          {/* Active progress line (animated) */}
          <motion.div 
            className="absolute h-1.5 bg-primary w-0 top-1/2 transform -translate-y-1/2 z-0 rounded-full"
            initial={{ width: "0%" }}
            animate={{ 
              width: `${(Math.max(0, currentStep - 1) / (steps.length - 1)) * 100}%` 
            }}
            transition={{ 
              duration: 0.5,
              ease: "easeInOut"
            }}
          />
          
          {/* Step circles */}
          <div className="relative flex justify-between w-full">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ 
                    scale: step.id <= currentStep ? 1 : 0.8,
                    y: step.id === currentStep ? -5 : 0
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30
                  }}
                  className={`
                    w-9 h-9 rounded-full flex items-center justify-center
                    border-2 z-10 shadow-md transition-colors duration-300
                    ${getStepClassNames(step)}
                  `}
                >
                  {step.status === "completed" && (
                    <Check size={18} className="text-white" />
                  )}
                  {step.status === "incorrect" && (
                    <X size={18} className="text-white" />
                  )}
                  {step.status === "current" && (
                    <div className="w-3 h-3 bg-white rounded-full" />
                  )}
                  {step.status === "upcoming" && (
                    <Circle size={16} className="text-gray-400" />
                  )}
                </motion.div>
                
                {/* Question number */}
                <motion.span
                  initial={{ opacity: 0.5 }}
                  animate={{ 
                    opacity: step.id <= currentStep ? 1 : 0.5,
                    y: step.id === currentStep ? -3 : 0
                  }}
                  transition={{ delay: 0.1 }}
                  className={`text-sm mt-2 font-semibold ${step.id === currentStep ? 'text-primary' : 'text-gray-600'}`}
                >
                  Q{step.id}
                </motion.span>
                
                {/* Question type indicator */}
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ 
                    opacity: step.id === currentStep ? 1 : 0,
                    y: step.id === currentStep ? 0 : -5
                  }}
                  transition={{ delay: 0.2 }}
                  className={`
                    text-xs mt-1 px-2 py-0.5 rounded-full
                    ${step.type === "quantitative" ? "bg-emerald-100 text-emerald-800" : "bg-indigo-100 text-indigo-800"}
                  `}
                >
                  {step.type === "quantitative" ? "Quant" : "Verbal"}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper functions for dynamic styling
function getStepClassNames(step: ProgressStep): string {
  if (step.status === "completed") {
    return "bg-emerald-500 border-emerald-500";
  }
  if (step.status === "incorrect") {
    return "bg-red-500 border-red-500";
  }
  if (step.status === "current") {
    return "bg-primary border-primary";
  }
  
  if (step.type === "quantitative") {
    return "bg-white border-emerald-200";
  }
  return "bg-white border-indigo-200";
}