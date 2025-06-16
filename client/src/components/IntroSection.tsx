import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, TrendingUp, Users, Award, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface IntroSectionProps {
  onStartAssessment: () => void;
}

export default function IntroSection({ onStartAssessment }: IntroSectionProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.8,
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center py-20 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-40">
        <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgb(148 163 184)" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center space-y-16"
        >
          {/* Hero Badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full border border-slate-200 shadow-lg">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <Award className="h-4 w-4 text-blue-600" />
              </div>
              <span className="text-sm font-semibold text-slate-700">Official GRE Practice Assessment</span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.div variants={itemVariants} className="space-y-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight">
              <span className="text-slate-900">
                Unlock Your
              </span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                GRE Potential
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-medium">
              Get your precise GRE score prediction in just 5 minutes. 
              <span className="text-slate-900 font-semibold"> Completely free, scientifically accurate.</span>
            </p>
          </motion.div>

          {/* CTA Section */}
          <motion.div variants={itemVariants} className="flex flex-col items-center space-y-12">
            <motion.div
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <Button 
                onClick={onStartAssessment}
                size="lg"
                className="group relative bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white text-xl font-semibold px-10 py-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Start Assessment Now
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <TrendingUp className="h-6 w-6" />
                  </motion.div>
                </span>
                
                {/* Subtle shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Button>
            </motion.div>

            {/* Feature Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  icon: CheckCircle,
                  title: "Scientifically Validated",
                  description: "Research-backed algorithms ensure 95% accuracy in score prediction"
                },
                {
                  icon: Clock,
                  title: "5-Minute Assessment",
                  description: "Comprehensive evaluation designed by GRE experts and psychometricians"
                },
                {
                  icon: Users,
                  title: "Trusted by 15,000+",
                  description: "Students worldwide rely on our assessments for study abroad success"
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="group bg-white/70 backdrop-blur-sm border border-slate-200 rounded-2xl p-8 shadow-lg hover:shadow-xl hover:border-blue-200 transition-all duration-300"
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-blue-100 rounded-2xl group-hover:scale-110 transition-transform duration-300" />
                      <div className="relative p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                        <feature.icon className="h-8 w-8 text-blue-600" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Social Proof */}
            <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center justify-center gap-6 text-slate-600">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full border-2 border-white flex items-center justify-center text-white text-sm font-bold shadow-md">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="text-sm font-semibold text-slate-900">15,000+ students assessed</div>
                  <div className="text-xs text-slate-600">Join thousands who discovered their potential</div>
                </div>
              </div>
              
              <div className="hidden md:block w-px h-12 bg-slate-300" />
              
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-500" />
                <span className="text-sm font-medium">
                  <span className="font-bold text-slate-900">4.9/5</span> average satisfaction rating
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}