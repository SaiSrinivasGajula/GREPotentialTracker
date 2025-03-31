import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Badge, { BadgeType } from "./Badge";

interface BadgeCollectionProps {
  userAnswers: Record<string, string>;
  scores: {
    quantitative: number;
    verbal: number;
    total: number;
  };
  completionTime?: number; // in seconds
}

export default function BadgeCollection({ userAnswers, scores, completionTime }: BadgeCollectionProps) {
  const [earnedBadges, setEarnedBadges] = useState<BadgeType[]>([]);
  const [badgeAnimIndex, setBadgeAnimIndex] = useState<number>(-1);
  
  // Calculate earned badges based on performance
  useEffect(() => {
    const badges: BadgeType[] = [];
    
    // Always add completion badge
    badges.push("completion");
    
    // Verbal master badge (90%+ on verbal section)
    if (scores.verbal >= 153) { // 90% of 170
      badges.push("verbal_master");
    }
    
    // Quantitative master badge (90%+ on quantitative section)
    if (scores.quantitative >= 153) { // 90% of 170
      badges.push("quant_master");
    }
    
    // Perfect score badge
    if (scores.total >= 330) { // near perfect
      badges.push("perfect_score");
    }
    
    // Quick thinker badge (completed in under 5 minutes)
    if (completionTime && completionTime < 300) {
      badges.push("quick_thinker");
    }
    
    // First attempt pro badge
    const correctAnswers = Object.keys(userAnswers).filter(
      questionId => userAnswers[questionId] === "correct"
    ).length;
    
    if (correctAnswers >= 7) {
      badges.push("first_attempt");
    }
    
    // Add persistence badge for completing all questions
    if (Object.keys(userAnswers).length === 10) {
      badges.push("persistence");
    }
    
    // Add halfway hero badge
    if (Object.keys(userAnswers).length >= 5) {
      badges.push("halfway_hero");
    }
    
    setEarnedBadges(badges);
  }, [userAnswers, scores, completionTime]);
  
  // Animate badges appearing one by one
  useEffect(() => {
    if (badgeAnimIndex < earnedBadges.length - 1) {
      const timer = setTimeout(() => {
        setBadgeAnimIndex(prev => prev + 1);
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [badgeAnimIndex, earnedBadges.length]);
  
  // Start animation when badges are calculated
  useEffect(() => {
    if (earnedBadges.length > 0 && badgeAnimIndex === -1) {
      setBadgeAnimIndex(0);
    }
  }, [earnedBadges, badgeAnimIndex]);
  
  // All possible badges to display (earned and locked)
  const allBadges: BadgeType[] = [
    "verbal_master", 
    "quant_master", 
    "perfect_score", 
    "quick_thinker", 
    "first_attempt", 
    "persistence",
    "halfway_hero",
    "completion"
  ];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 bg-white rounded-lg shadow-md"
    >
      <h3 className="text-xl font-bold text-center mb-2">Your Achievement Badges</h3>
      <p className="text-gray-600 text-center mb-6">
        You've earned {earnedBadges.length} out of {allBadges.length} badges!
      </p>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        {allBadges.map((badgeType, index) => {
          const isEarned = earnedBadges.includes(badgeType);
          const shouldAnimate = isEarned && index <= badgeAnimIndex;
          
          return (
            <Badge
              key={badgeType}
              type={badgeType}
              unlocked={isEarned}
              animate={shouldAnimate}
            />
          );
        })}
      </div>
    </motion.div>
  );
}