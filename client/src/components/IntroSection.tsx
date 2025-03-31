import { Button } from "@/components/ui/button";
import { Sparkles, GraduationCap, BrainCircuit, Clock, Globe } from "lucide-react";
import { motion } from "framer-motion";
import fjMascotPath from "@assets/fj_mascot.png";

interface IntroSectionProps {
  onStartAssessment: () => void;
}

export default function IntroSection({ onStartAssessment }: IntroSectionProps) {
  return (
    <section className="py-12 md:py-20 transition-all duration-500 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Main Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-12">
            <div className="bg-gradient-to-r from-primary/10 to-purple-100 px-6 py-8 md:px-12 md:py-14">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left md:flex-1">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-8"
                  >
                    <Sparkles className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium text-gray-700">Free GRE Score Prediction</span>
                  </motion.div>
                  
                  <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-700 font-styrene">
                    Predict Your GRE Score in 5 Minutes
                  </h1>
                  <p className="text-xl text-gray-600 max-w-2xl mx-auto md:mx-0 mb-8 font-styrene">
                    Take our quick assessment to see your potential GRE score out of 340
                  </p>
                  
                  <div className="mb-8">
                    <Button 
                      onClick={onStartAssessment}
                      className="bg-primary hover:bg-primary/90 text-white font-medium py-6 px-10 rounded-lg text-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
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
                  className="flex-shrink-0 relative"
                >
                  <img 
                    src={fjMascotPath} 
                    alt="Foreign Jaoo Mascot" 
                    className="h-64 md:h-80 object-contain z-10 relative" 
                  />
                  <div className="absolute -bottom-4 -left-4 -right-4 h-8 bg-black/5 rounded-full blur-md transform rotate-3"></div>
                </motion.div>
              </div>
            </div>
            
            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8 md:p-10 bg-white">
              <div className="flex flex-col items-center text-center p-5 rounded-xl bg-gray-50 border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="bg-primary/10 p-3 rounded-full mb-4">
                  <BrainCircuit className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 font-styrene">Personalized Analysis</h3>
                <p className="text-gray-600 text-sm">Get insights into your verbal and quantitative reasoning skills</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-5 rounded-xl bg-gray-50 border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="bg-primary/10 p-3 rounded-full mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 font-styrene">Quick Assessment</h3>
                <p className="text-gray-600 text-sm">Complete the quiz in just 5 minutes and get your score instantly</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-5 rounded-xl bg-gray-50 border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="bg-primary/10 p-3 rounded-full mb-4">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 font-styrene">Study Recommendations</h3>
                <p className="text-gray-600 text-sm">Receive customized study tips based on your performance</p>
              </div>
            </div>
            
            {/* Social Proof */}
            <div className="bg-gray-50 border-t border-gray-100 p-6 flex justify-center items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              <p className="text-sm font-medium text-gray-700">
                Helping <span className="text-primary font-semibold">500+</span> students achieve their study abroad dreams
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
