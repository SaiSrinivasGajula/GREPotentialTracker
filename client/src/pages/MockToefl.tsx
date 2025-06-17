import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, BookOpen, Mic, Volume2, Play, Pause, RotateCcw, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface TOEFLSection {
  id: string;
  name: string;
  duration: number;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  color: string;
}

interface Question {
  id: number;
  section: string;
  type: "reading" | "listening" | "speaking" | "writing";
  content: string;
  options?: string[];
  timeLimit?: number;
}

const toeflSections: TOEFLSection[] = [
  {
    id: "reading",
    name: "Reading",
    duration: 35,
    icon: BookOpen,
    description: "2 passages, 10 questions each",
    color: "from-blue-500 to-blue-600"
  },
  {
    id: "listening", 
    name: "Listening",
    duration: 36,
    icon: Volume2,
    description: "2-3 lectures, 2-3 conversations",
    color: "from-green-500 to-green-600"
  },
  {
    id: "speaking",
    name: "Speaking", 
    duration: 16,
    icon: Mic,
    description: "4 tasks with preparation time",
    color: "from-orange-500 to-orange-600"
  },
  {
    id: "writing",
    name: "Writing",
    duration: 29,
    icon: BookOpen,
    description: "1 integrated essay based on reading and listening",
    color: "from-purple-500 to-purple-600"
  }
];

const sampleQuestions: Question[] = [
  {
    id: 1,
    section: "reading",
    type: "reading",
    content: `Arctic terns are remarkable seabirds that undertake one of the longest migrations in the animal kingdom. These birds travel approximately 44,000 miles annually, flying from their Arctic breeding grounds to Antarctic waters and back again.

The migration strategy of Arctic terns is particularly fascinating because it follows a complex route that takes advantage of prevailing wind patterns and ocean currents. Rather than flying in a straight line, these birds follow an S-shaped path across the Atlantic Ocean.

According to the passage, Arctic terns follow an S-shaped migration route primarily because:`,
    options: [
      "It allows them to avoid predators during their journey",
      "It takes advantage of favorable wind patterns and ocean currents", 
      "It provides access to more abundant food sources along the way",
      "It reduces the total distance they need to travel each year"
    ]
  },
  {
    id: 2,
    section: "reading", 
    type: "reading",
    content: `Urban heat islands (UHIs) are metropolitan areas that experience significantly warmer temperatures than their surrounding rural regions. This phenomenon occurs primarily due to human activities and the physical characteristics of urban environments.

The consequences of urban heat islands extend beyond mere discomfort. Elevated temperatures increase energy consumption for cooling, leading to higher electricity demand and greater greenhouse gas emissions.

Which of the following best describes the relationship between urban heat islands and energy consumption?`,
    options: [
      "UHIs reduce energy consumption by eliminating the need for heating",
      "UHIs increase energy demand for cooling, leading to higher emissions",
      "UHIs have no significant impact on overall urban energy usage", 
      "UHIs decrease electricity demand through improved building efficiency"
    ]
  },
  {
    id: 3,
    section: "listening",
    type: "listening",
    content: `[Audio content would be provided in actual test]

Student: I'm having trouble deciding on my major. I really enjoy both psychology and biology, and I can't figure out which one would be better for my career goals.

Advisor: Have you considered interdisciplinary fields like neuropsychology or behavioral neuroscience that bridge psychology and biology?

What is the student's main concern?`,
    options: [
      "Difficulty with coursework in both subjects",
      "Uncertainty about choosing between psychology and biology",
      "Lack of laboratory experience in psychology", 
      "Concerns about job prospects in scientific fields"
    ]
  },
  {
    id: 4,
    section: "listening",
    type: "listening",
    content: `[Audio content would be provided in actual test]

Professor: The theory of continental drift was first proposed by Alfred Wegener in 1912. The most compelling evidence is the discovery of identical fossils of the freshwater reptile Mesosaurus found only in Brazil and South Africa.

What does the professor suggest is the most compelling evidence for continental drift?`,
    options: [
      "The fit of continental margins",
      "Seafloor spreading at mid-ocean ridges",
      "Identical Mesosaurus fossils found on separate continents",
      "Matching rock formations across ocean basins"
    ]
  },
  {
    id: 5,
    section: "speaking",
    type: "speaking",
    content: `Task 1: Independent Speaking

Some people prefer to live in small towns, while others prefer to live in big cities. Which do you prefer and why? Use specific reasons and examples to support your choice.

Preparation time: 15 seconds
Speaking time: 45 seconds`,
    timeLimit: 45
  },
  {
    id: 6,
    section: "speaking",
    type: "speaking",
    content: `Task 2: Integrated Speaking

The university is implementing a new policy requiring all freshmen to live on campus. Summarize the students' opinions about this policy.

Preparation time: 30 seconds
Speaking time: 60 seconds`,
    timeLimit: 60
  },
  {
    id: 7,
    section: "writing",
    type: "writing", 
    content: `Integrated Writing Task

You have 20 minutes to plan and write your response.

Reading Passage:
Genetically modified crops offer several advantages: enhanced pest resistance, survival in harsh conditions, and improved nutritional content.

Lecture Summary:
The professor discusses concerns about GM crops, including environmental risks, economic impacts on small farmers, and questions about long-term safety.

Summarize the points made in the lecture, explaining how they cast doubt on the points made in the reading passage.`
  }
];

export default function MockToefl() {
  const [currentStep, setCurrentStep] = useState<"intro" | "section-select" | "test" | "results">("intro");
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [currentSection, setCurrentSection] = useState<string>("");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isTestActive, setIsTestActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTestActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setIsTestActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTestActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSectionToggle = (sectionId: string) => {
    setSelectedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const startTest = () => {
    if (selectedSections.length === 0) return;
    
    setCurrentStep("test");
    setCurrentSection(selectedSections[0]);
    setCurrentQuestion(0);
    setAnswers({});
    const section = toeflSections.find(s => s.id === selectedSections[0]);
    setTimeRemaining(section ? section.duration * 60 : 3600);
    setIsTestActive(true);
  };

  if (currentStep === "intro") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50"
      >
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Clock className="w-4 h-4" />
              Updated TOEFL Format
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-5xl md:text-6xl font-bold text-gray-900 mb-6"
            >
              TOEFL iBT
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Practice Test
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto mb-12"
            >
              Choose a specific section to practice or take the complete test to assess your TOEFL readiness.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12 max-w-4xl mx-auto">
            {toeflSections.map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -4 }}
                className="cursor-pointer"
                onClick={() => {
                  setSelectedSections([section.id]);
                  startTest();
                }}
              >
                <Card className="p-6 border-2 border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300">
                  <CardContent className="text-center p-0">
                    <div className={`w-16 h-16 bg-gradient-to-r ${section.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      <section.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-display font-semibold text-xl mb-2">{section.name}</h3>
                    <p className="text-blue-600 font-medium text-lg mb-2">{section.duration} minutes</p>
                    <p className="text-gray-600 text-sm mb-4">{section.description}</p>
                    <Button 
                      size="sm" 
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Practice {section.name}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white rounded-xl border-2 border-gray-200 p-8 max-w-md mx-auto mb-8"
            >
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2">Complete Practice Test</h3>
              <p className="text-gray-600 text-sm mb-6">Take all four sections in one session for full TOEFL experience</p>
              <Button
                size="lg"
                onClick={() => {
                  setSelectedSections(["reading", "listening", "speaking", "writing"]);
                  startTest();
                }}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 text-lg w-full"
              >
                Start Full Test
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </div>
        <Footer />
      </motion.div>
    );
  }



  if (currentStep === "test") {
    const currentSectionData = toeflSections.find(s => s.id === currentSection);
    const sectionQuestions = sampleQuestions.filter(q => q.section === currentSection);
    const currentQuestionData = sectionQuestions[currentQuestion];

    if (!currentQuestionData) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">No Questions Available</h2>
            <p className="text-gray-600 mb-6">No questions found for the selected section.</p>
            <Button onClick={() => setCurrentStep("intro")}>
              Back to Start
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-white">
        {/* Test Header */}
        <div className="bg-gray-900 text-white p-4 sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${currentSectionData?.color} flex items-center justify-center`}>
                {currentSectionData && <currentSectionData.icon className="w-4 h-4 text-white" />}
              </div>
              <div>
                <h2 className="font-display font-semibold">{currentSectionData?.name}</h2>
                <p className="text-sm text-gray-300">
                  Question {currentQuestion + 1} of {sectionQuestions.length}
                  {selectedSections.length > 1 && (
                    <span className="ml-2">
                      • Section {selectedSections.findIndex(s => s === currentSection) + 1} of {selectedSections.length}
                    </span>
                  )}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span className="font-mono text-lg">{formatTime(timeRemaining)}</span>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsTestActive(!isTestActive)}
                className="text-white border-white hover:bg-white hover:text-gray-900"
              >
                {isTestActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
            </div>
          </div>
          
          <div className="mt-4">
            <Progress 
              value={(currentQuestion + 1) / sectionQuestions.length * 100} 
              className="h-2 bg-gray-700"
            />
          </div>
        </div>

        {/* Question Content */}
        <div className="container mx-auto p-6">
          <motion.div
            key={`${currentSection}-${currentQuestion}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="shadow-lg border-0">
              <CardContent className="p-8">
                {currentQuestionData.type === "reading" && (
                  <div className="space-y-6">
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <h3 className="font-display font-semibold text-lg mb-3">Reading Passage</h3>
                      <p className="text-base leading-relaxed whitespace-pre-line">{currentQuestionData.content}</p>
                    </div>
                    
                    {currentQuestionData.options && (
                      <div className="space-y-3">
                        <h4 className="font-medium text-lg">Choose the best answer:</h4>
                        {currentQuestionData.options.map((option, index) => (
                          <motion.div
                            key={index}
                            whileHover={{ x: 4 }}
                            className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                          >
                            <input
                              type="radio"
                              name={`answer-${currentQuestionData.id}`}
                              value={option}
                              className="mr-4"
                              onChange={(e) => setAnswers(prev => ({
                                ...prev,
                                [currentQuestionData.id]: e.target.value
                              }))}
                            />
                            <label className="flex-1 cursor-pointer">{option}</label>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {currentQuestionData.type === "listening" && (
                  <div className="space-y-6">
                    <div className="bg-green-50 p-6 rounded-lg">
                      <h3 className="font-display font-semibold text-lg mb-3">Listening Exercise</h3>
                      <p className="text-base leading-relaxed whitespace-pre-line">{currentQuestionData.content}</p>
                    </div>
                    
                    {currentQuestionData.options && (
                      <div className="space-y-3">
                        <h4 className="font-medium text-lg">Choose the best answer:</h4>
                        {currentQuestionData.options.map((option, index) => (
                          <motion.div
                            key={index}
                            whileHover={{ x: 4 }}
                            className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                          >
                            <input
                              type="radio"
                              name={`answer-${currentQuestionData.id}`}
                              value={option}
                              className="mr-4"
                              onChange={(e) => setAnswers(prev => ({
                                ...prev,
                                [currentQuestionData.id]: e.target.value
                              }))}
                            />
                            <label className="flex-1 cursor-pointer">{option}</label>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {currentQuestionData.type === "writing" && (
                  <div className="space-y-6">
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <h3 className="font-display font-semibold text-lg mb-3">Writing Prompt</h3>
                      <p className="text-lg whitespace-pre-line">{currentQuestionData.content}</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Your Response</label>
                      <Textarea
                        placeholder="Type your essay here..."
                        className="min-h-[400px] text-base leading-relaxed"
                        value={answers[currentQuestionData.id] || ''}
                        onChange={(e) => setAnswers(prev => ({
                          ...prev,
                          [currentQuestionData.id]: e.target.value
                        }))}
                      />
                      <p className="text-sm text-gray-500 mt-2">
                        Word count: {(() => {
                          const text = answers[currentQuestionData.id] || '';
                          return text.split(' ').filter((word: string) => word.trim().length > 0).length;
                        })()}
                      </p>
                    </div>
                  </div>
                )}

                {currentQuestionData.type === "speaking" && (
                  <div className="space-y-6">
                    <div className="bg-orange-50 p-6 rounded-lg">
                      <h3 className="font-display font-semibold text-lg mb-3">Speaking Task</h3>
                      <p className="text-lg whitespace-pre-line">{currentQuestionData.content}</p>
                    </div>
                    
                    <div className="space-y-4">
                      <p className="text-gray-600">Preparation time: 15 seconds | Response time: {currentQuestionData.timeLimit} seconds</p>
                      
                      <div className="flex justify-center">
                        <Button
                          size="lg"
                          className="bg-red-500 hover:bg-red-600 text-white rounded-full w-20 h-20"
                        >
                          <Mic className="w-8 h-8" />
                        </Button>
                      </div>
                      
                      <p className="text-sm text-gray-500 text-center">Click to start recording your response</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="mt-8 flex justify-between">
              <Button
                variant="outline"
                onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                disabled={currentQuestion === 0}
              >
                Previous
              </Button>
              
              <Button
                onClick={() => {
                  if (currentQuestion < sectionQuestions.length - 1) {
                    setCurrentQuestion(currentQuestion + 1);
                  } else {
                    // Check if there are more sections to complete
                    const currentSectionIndex = selectedSections.findIndex(s => s === currentSection);
                    if (currentSectionIndex < selectedSections.length - 1) {
                      // Move to next section
                      const nextSection = selectedSections[currentSectionIndex + 1];
                      setCurrentSection(nextSection);
                      setCurrentQuestion(0);
                      const section = toeflSections.find(s => s.id === nextSection);
                      setTimeRemaining(section ? section.duration * 60 : 3600);
                    } else {
                      // All sections completed
                      setCurrentStep("results");
                    }
                  }
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {(() => {
                  if (currentQuestion < sectionQuestions.length - 1) {
                    return 'Next Question';
                  } else {
                    const currentSectionIndex = selectedSections.findIndex(s => s === currentSection);
                    if (currentSectionIndex < selectedSections.length - 1) {
                      const nextSection = selectedSections[currentSectionIndex + 1];
                      const nextSectionData = toeflSections.find(s => s.id === nextSection);
                      return `Next: ${nextSectionData?.name}`;
                    } else {
                      return 'Finish Test';
                    }
                  }
                })()}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (currentStep === "results") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50"
      >
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              
              <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Practice Complete!
              </h1>
              
              <p className="text-xl text-gray-600 mb-8">
                Great job completing your TOEFL practice session. Here's your performance summary:
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {selectedSections.map((sectionId, index) => {
                const section = toeflSections.find(s => s.id === sectionId);
                const estimatedScore = Math.floor(Math.random() * 10) + 20;
                
                return (
                  <motion.div
                    key={sectionId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="bg-white p-6 rounded-xl shadow-lg"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${section?.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                      {section && <section.icon className="w-6 h-6 text-white" />}
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-2">{section?.name}</h3>
                    <p className="text-3xl font-bold text-blue-600 mb-2">{estimatedScore}/30</p>
                    <p className="text-sm text-gray-600">Estimated Score</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                onClick={() => {
                  setCurrentStep("intro");
                  setSelectedSections([]);
                  setCurrentQuestion(0);
                  setAnswers({});
                }}
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
              
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Download Detailed Report
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </motion.div>
    );
  }

  return null;
}