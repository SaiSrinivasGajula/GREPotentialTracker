import { motion } from "framer-motion";
import { 
  Award, 
  Brain, 
  Calculator, 
  BookOpen, 
  Target, 
  Zap, 
  Trophy, 
  Lightbulb, 
  Clock, 
  ThumbsUp
} from "lucide-react";

export type BadgeType = 
  | "verbal_master" 
  | "quant_master" 
  | "perfect_score" 
  | "quick_thinker" 
  | "first_attempt" 
  | "persistence"
  | "halfway_hero"
  | "completion";

interface BadgeProps {
  type: BadgeType;
  unlocked: boolean;
  animate?: boolean;
}

const badgeConfig = {
  verbal_master: {
    icon: BookOpen,
    name: "Verbal Master",
    description: "Scored 90% or higher on verbal questions",
    color: "bg-blue-500",
    borderColor: "border-blue-600",
    shadowColor: "shadow-blue-500/50",
  },
  quant_master: {
    icon: Calculator,
    name: "Quantitative Master",
    description: "Scored 90% or higher on quantitative questions",
    color: "bg-green-500",
    borderColor: "border-green-600",
    shadowColor: "shadow-green-500/50",
  },
  perfect_score: {
    icon: Trophy,
    name: "Perfect Score",
    description: "Achieved a perfect score on the assessment",
    color: "bg-yellow-500",
    borderColor: "border-yellow-600",
    shadowColor: "shadow-yellow-500/50",
  },
  quick_thinker: {
    icon: Zap,
    name: "Quick Thinker",
    description: "Completed the assessment in under 5 minutes",
    color: "bg-purple-500",
    borderColor: "border-purple-600",
    shadowColor: "shadow-purple-500/50",
  },
  first_attempt: {
    icon: Target,
    name: "First Attempt Pro",
    description: "Answered 7+ questions correctly on your first try",
    color: "bg-red-500",
    borderColor: "border-red-600",
    shadowColor: "shadow-red-500/50",
  },
  persistence: {
    icon: ThumbsUp,
    name: "Persistence",
    description: "Completed the assessment without giving up",
    color: "bg-indigo-500",
    borderColor: "border-indigo-600",
    shadowColor: "shadow-indigo-500/50",
  },
  halfway_hero: {
    icon: Lightbulb,
    name: "Halfway Hero",
    description: "Reached the halfway point of the assessment",
    color: "bg-teal-500",
    borderColor: "border-teal-600", 
    shadowColor: "shadow-teal-500/50",
  },
  completion: {
    icon: Award,
    name: "GRE Explorer",
    description: "Completed the full GRE assessment",
    color: "bg-pink-500",
    borderColor: "border-pink-600",
    shadowColor: "shadow-pink-500/50",
  }
};

export default function Badge({ type, unlocked, animate = true }: BadgeProps) {
  const config = badgeConfig[type];
  const Icon = config.icon;
  
  return (
    <motion.div
      initial={animate ? { scale: 0.8, opacity: 0 } : undefined}
      animate={animate ? { scale: 1, opacity: 1 } : undefined}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className={`relative flex flex-col items-center ${unlocked ? "" : "opacity-50 grayscale"}`}
    >
      <div 
        className={`
          w-16 h-16 rounded-full flex items-center justify-center mb-2
          ${unlocked ? config.color : "bg-gray-400"}
          ${unlocked ? config.shadowColor : "shadow-gray-400/50"}
          border-2 ${unlocked ? config.borderColor : "border-gray-500"}
          shadow-lg
        `}
      >
        <Icon className="w-8 h-8 text-white" />
      </div>
      <span className="font-medium text-sm text-center">{config.name}</span>
      {unlocked && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-md border border-gray-200"
        >
          <Award className="w-4 h-4 text-yellow-500" />
        </motion.div>
      )}
    </motion.div>
  );
}