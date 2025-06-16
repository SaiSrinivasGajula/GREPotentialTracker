import { Button } from "@/components/ui/button";
import { Sparkles, GraduationCap, BrainCircuit, Clock, Globe } from "lucide-react";
import { motion } from "framer-motion";
import fjMascotPath from "@assets/fj_mascot.png";

interface IntroSectionProps {
  onStartAssessment: () => void;
}

export default function IntroSection({ onStartAssessment }: IntroSectionProps) {
  return (
    <section className="py-4 transition-all duration-500 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-primary/10 to-purple-100 px-5 py-8 md:px-8 md:py-12 relative">
            <div className="flex flex-col items-center justify-between gap-4">
              <div className="relative w-full max-w-xl mx-auto pb-2">
                <div className="text-center">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full shadow-md mb-4"
                  >
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="text-xs font-medium text-gray-700">Free GRE Score Prediction</span>
                  </motion.div>
                  
                  <div className="md:flex md:items-start md:justify-center relative">
                    <div className="md:text-right md:pr-0 md:mr-4 md:max-w-xs">
                      <h1 className="font-display text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-700">
                        Predict Your GRE Score in 5 Minutes
                      </h1>
                      <p className="text-lg text-gray-600 mb-5 md:text-right">
                        Take our quick assessment to see your <br className="hidden md:block" />potential GRE score out of 340
                      </p>
                      
                      <div className="mb-2 md:text-right">
                        <Button 
                          onClick={onStartAssessment}
                          className="bg-primary hover:bg-primary/90 text-white font-medium py-3 px-8 rounded-lg text-base shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                        >
                          Start Quiz
                        </Button>
                      </div>
                    </div>
                    
                    {/* Mascot Image */}
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.6,
                        delay: 0.2,
                        type: "spring", 
                        stiffness: 100 
                      }}
                      className="hidden md:block md:relative md:top-0 md:right-0"
                    >
                      <img 
                        src={fjMascotPath} 
                        alt="Foreign Jaoo Mascot" 
                        className="h-44 w-auto object-contain z-10 relative mt-1" 
                      />
                      <div className="absolute -bottom-3 -left-3 -right-3 h-6 bg-black/5 rounded-full blur-md transform rotate-3"></div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-5 bg-white">
            <div className="flex flex-col items-center text-center p-3 rounded-lg bg-gray-50 border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="bg-primary/10 p-2 rounded-full mb-2">
                <BrainCircuit className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-gray-800 mb-1 text-sm">Personalized Analysis</h3>
              <p className="text-gray-600 text-xs">Get insights into your verbal and quantitative reasoning skills</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-3 rounded-lg bg-gray-50 border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="bg-primary/10 p-2 rounded-full mb-2">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-gray-800 mb-1 text-sm">Quick Assessment</h3>
              <p className="text-gray-600 text-xs">Complete the quiz in just 5 minutes and get your score instantly</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-3 rounded-lg bg-gray-50 border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="bg-primary/10 p-2 rounded-full mb-2">
                <GraduationCap className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-gray-800 mb-1 text-sm">Study Recommendations</h3>
              <p className="text-gray-600 text-xs">Receive customized study tips based on your performance</p>
            </div>
          </div>
          
          {/* Social Proof */}
          <div className="bg-gray-50 border-t border-gray-100 py-3 px-4 flex justify-center items-center gap-2">
            <Globe className="h-4 w-4 text-primary" />
            <p className="text-xs font-medium text-gray-700">
              Helping <span className="text-primary font-semibold">500+</span> students achieve their study abroad dreams
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
