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
    <div className="w-full py-6">
      <div className="flex flex-col items-center">
        <div className="relative flex items-center justify-between w-full max-w-3xl">
          {/* Progress line */}
          <div className="absolute h-1 bg-gray-200 w-full top-1/2 transform -translate-y-1/2 z-0"></div>
          
          {/* Active progress line (animated) */}
          <motion.div 
            className="absolute h-1 bg-primary w-0 top-1/2 transform -translate-y-1/2 z-0"
            initial={{ width: "0%" }}
            animate={{ 
              width: `${(Math.max(0, currentStep - 1) / (steps.length - 1)) * 100}%` 
            }}
            transition={{ duration: 0.5 }}
          />
          
          {/* Step circles */}
          <div className="relative flex justify-between w-full">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ 
                    scale: step.id <= currentStep ? 1 : 0.8,
                    backgroundColor: getStepBackgroundColor(step),
                    borderColor: getStepBorderColor(step)
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30
                  }}
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center
                    border-2 z-10
                    ${step.type === "quantitative" ? "bg-green-100" : "bg-blue-100"}
                  `}
                >
                  {step.status === "completed" && (
                    <Check size={16} className="text-green-600" />
                  )}
                  {step.status === "incorrect" && (
                    <X size={16} className="text-red-600" />
                  )}
                  {step.status === "current" && (
                    <div className="w-3 h-3 bg-primary rounded-full" />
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
                    color: step.id === currentStep ? "var(--primary)" : "#6b7280" 
                  }}
                  className="text-xs mt-1 font-medium"
                >
                  Q{step.id}
                </motion.span>
                
                {/* Question type indicator */}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: step.id === currentStep ? 1 : 0
                  }}
                  className={`
                    text-xs mt-1 px-2 py-0.5 rounded-full
                    ${step.type === "quantitative" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"}
                  `}
                >
                  {step.type === "quantitative" ? "Quant" : "Verbal"}
                </motion.span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper functions for dynamic styling
function getStepBackgroundColor(step: ProgressStep): string {
  if (step.status === "completed") return "#10b981"; // green-500
  if (step.status === "incorrect") return "#ef4444"; // red-500
  if (step.status === "current") return "white";
  return "#f3f4f6"; // gray-100
}

function getStepBorderColor(step: ProgressStep): string {
  if (step.status === "completed") return "#10b981"; // green-500
  if (step.status === "incorrect") return "#ef4444"; // red-500
  if (step.status === "current") return "var(--primary)";
  return "#d1d5db"; // gray-300
}