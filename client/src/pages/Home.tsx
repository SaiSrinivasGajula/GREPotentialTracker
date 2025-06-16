import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, BookOpen, FileText, Video, Sparkles, Star, Clock, Users, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const assessmentTools = [
  {
    id: "gre-readiness",
    title: "GRE Readiness Test",
    description: "Comprehensive assessment to evaluate your Graduate Record Examination preparedness",
    icon: BookOpen,
    color: "from-blue-500 to-blue-600",
    bgColor: "from-blue-50 to-blue-100",
    duration: "45 minutes",
    features: ["Quantitative Reasoning", "Verbal Reasoning", "Instant Scoring", "Performance Analytics"],
    route: "/gre-readiness",
    popularity: "Most Popular"
  },
  {
    id: "mock-toefl",
    title: "Mock TOEFL iBT",
    description: "Practice the complete TOEFL internet-based test with authentic question formats",
    icon: BookOpen,
    color: "from-green-500 to-green-600", 
    bgColor: "from-green-50 to-green-100",
    duration: "3 hours",
    features: ["Reading", "Listening", "Speaking", "Writing"],
    route: "/mock-toefl",
    popularity: "Trending"
  },
  {
    id: "sop-lor-screening",
    title: "SOP & LoR Screening",
    description: "AI-powered analysis and improvement suggestions for your application documents",
    icon: Sparkles,
    color: "from-purple-500 to-purple-600",
    bgColor: "from-purple-50 to-purple-100", 
    duration: "Instant",
    features: ["Document Upload", "AI Analysis", "Improvement Suggestions", "Expert Feedback"],
    route: "/sop-lor-screening",
    popularity: "New"
  },
  {
    id: "mock-visa-interview",
    title: "Mock Visa Interview",
    description: "Practice sessions with former visa officers and immigration experts",
    icon: Video,
    color: "from-indigo-500 to-indigo-600",
    bgColor: "from-indigo-50 to-indigo-100",
    duration: "60 minutes",
    features: ["Expert Interviewers", "Real-time Feedback", "Multiple Visa Types", "Flexible Scheduling"],
    route: "/mock-visa-interview",
    popularity: "Premium"
  }
];

const stats = [
  { label: "Students Helped", value: "10,000+", icon: Users },
  { label: "Success Rate", value: "94%", icon: Target },
  { label: "Expert Rating", value: "4.9/5", icon: Star },
  { label: "Avg. Improvement", value: "25%", icon: TrendingUp }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 opacity-70" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-6 py-3 rounded-full text-sm font-medium mb-8">
                <Sparkles className="w-4 h-4" />
                Complete Study Abroad Assessment Platform
              </div>
              
              <h1 className="font-display text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Master Your 
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
                  Study Abroad Journey
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                Comprehensive assessment tools designed by experts to evaluate, prepare, and perfect 
                every aspect of your international education application.
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center mb-12">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Link href="/mock-toefl">
                    Start Assessment
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-4 text-lg font-semibold rounded-xl border-2 hover:bg-gray-50"
                >
                  View Success Stories
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Assessment Tools Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Assessment Suite
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Four specialized tools designed to evaluate and enhance every critical component 
              of your study abroad application process.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {assessmentTools.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:scale-105 overflow-hidden">
                  <div className={`h-2 bg-gradient-to-r ${tool.color}`} />
                  
                  <CardHeader className="relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-br ${tool.bgColor} opacity-50`} />
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${tool.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <tool.icon className="w-7 h-7 text-white" />
                        </div>
                        
                        {tool.popularity && (
                          <Badge 
                            variant="secondary" 
                            className={`${
                              tool.popularity === "Most Popular" ? "bg-red-100 text-red-700 border-red-200" :
                              tool.popularity === "Trending" ? "bg-green-100 text-green-700 border-green-200" :
                              tool.popularity === "New" ? "bg-yellow-100 text-yellow-700 border-yellow-200" :
                              "bg-purple-100 text-purple-700 border-purple-200"
                            }`}
                          >
                            {tool.popularity}
                          </Badge>
                        )}
                      </div>
                      
                      <CardTitle className="font-display text-2xl font-bold text-gray-900 mb-3">
                        {tool.title}
                      </CardTitle>
                      
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {tool.description}
                      </p>
                      
                      <div className="flex items-center gap-2 mb-4">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-600">{tool.duration}</span>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-700 mb-3">Key Features:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {tool.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex-shrink-0" />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Button
                      asChild
                      className={`w-full bg-gradient-to-r ${tool.color} hover:shadow-lg transition-all duration-300 text-white font-semibold py-3 rounded-lg group-hover:shadow-xl`}
                    >
                      <Link href={tool.route}>
                        Start {tool.title}
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Application?
            </h2>
            
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Join thousands of successful students who used our comprehensive assessment platform 
              to secure their dream university admissions.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-50 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Link href="/mock-toefl">
                  Begin Your Journey
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
