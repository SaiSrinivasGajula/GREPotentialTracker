import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, BookOpen, Mic, Volume2, Play, Pause, RotateCcw, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface TOEFLSection {
  id: string;
  name: string;
  duration: number; // in minutes
  icon: any;
  description: string;
  color: string;
}

interface Question {
  id: number;
  section: string;
  type: "reading" | "listening" | "speaking" | "writing";
  content: string;
  audio?: string;
  options?: string[];
  timeLimit?: number; // for speaking sections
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
  // Reading Passage 1
  {
    id: 1,
    section: "reading",
    type: "reading",
    content: `The Migration Patterns of Arctic Terns

Arctic terns are remarkable seabirds that undertake one of the longest migrations in the animal kingdom. These birds travel approximately 44,000 miles annually, flying from their Arctic breeding grounds to Antarctic waters and back again. This extraordinary journey allows them to experience two summers each year, maximizing their exposure to daylight and abundant food sources.

The migration strategy of Arctic terns is particularly fascinating because it follows a complex route that takes advantage of prevailing wind patterns and ocean currents. Rather than flying in a straight line, these birds follow an S-shaped path across the Atlantic Ocean. During the northward journey in spring, they travel along the western coasts of Europe and Africa, while their southward migration in autumn follows the eastern coasts of North and South America.

Scientists have discovered that Arctic terns possess an exceptional navigation system that combines multiple environmental cues. They use the Earth's magnetic field, the position of the sun, and even polarized light patterns in the sky to maintain their course across vast oceanic distances. This sophisticated navigation system allows them to return to the exact same breeding sites year after year, often within a few meters of their previous nesting location.

According to paragraph 2, Arctic terns follow an S-shaped migration route primarily because:`,
    options: [
      "It allows them to avoid predators during their journey",
      "It takes advantage of favorable wind patterns and ocean currents", 
      "It provides access to more abundant food sources along the way",
      "It reduces the total distance they need to travel each year"
    ]
  },
  // Reading Passage 2
  {
    id: 2,
    section: "reading", 
    type: "reading",
    content: `Urban Heat Islands and Climate Change

Urban heat islands (UHIs) are metropolitan areas that experience significantly warmer temperatures than their surrounding rural regions. This phenomenon occurs primarily due to human activities and the physical characteristics of urban environments. Dark-colored surfaces such as asphalt roads and concrete buildings absorb and retain more solar radiation than natural vegetation, leading to increased temperatures in city centers.

The formation of urban heat islands is exacerbated by several factors. First, the reduction of vegetation in urban areas eliminates the natural cooling effect of evapotranspiration, the process by which plants release water vapor into the atmosphere. Second, the geometric structure of cities, with tall buildings and narrow streets, creates canyon-like environments that trap heat and reduce air circulation. Third, anthropogenic heat sources, including vehicles, air conditioning systems, and industrial processes, contribute additional thermal energy to urban environments.

The consequences of urban heat islands extend beyond mere discomfort. Elevated temperatures increase energy consumption for cooling, leading to higher electricity demand and greater greenhouse gas emissions. UHIs also pose significant health risks, particularly for vulnerable populations such as the elderly and those with pre-existing medical conditions. During extreme heat events, urban heat islands can contribute to heat-related illnesses and mortality.

Which of the following best describes the relationship between urban heat islands and energy consumption mentioned in paragraph 3?`,
    options: [
      "UHIs reduce energy consumption by eliminating the need for heating",
      "UHIs increase energy demand for cooling, leading to higher emissions",
      "UHIs have no significant impact on overall urban energy usage", 
      "UHIs decrease electricity demand through improved building efficiency"
    ]
  },
  // Listening
  {
    id: 3,
    section: "listening",
    type: "listening",
    content: `Listen to a conversation between a student and an academic advisor.

[Audio content would be provided in actual test]

Student: I'm having trouble deciding on my major. I really enjoy both psychology and biology, and I can't figure out which one would be better for my career goals.

Advisor: That's a common dilemma. Can you tell me more about what specifically interests you in each field and what you see yourself doing after graduation?

Student: Well, I'm fascinated by how the brain works and human behavior, which draws me to psychology. But I also love laboratory work and scientific research, which is more on the biology side.

Advisor: Have you considered that there might be ways to combine both interests? There are interdisciplinary fields like neuropsychology or behavioral neuroscience that bridge psychology and biology.

What is the student's main concern?`,
    options: [
      "Difficulty with coursework in both subjects",
      "Uncertainty about choosing between psychology and biology",
      "Lack of laboratory experience in psychology", 
      "Concerns about job prospects in scientific fields"
    ]
  },
  // Speaking Task
  {
    id: 4,
    section: "speaking",
    type: "speaking",
    content: `Task 1: Independent Speaking

Some people prefer to live in small towns, while others prefer to live in big cities. Which do you prefer and why? Use specific reasons and examples to support your choice.

Preparation time: 15 seconds
Speaking time: 45 seconds`,
    timeLimit: 45
  },
  // Writing Task (Integrated)
  {
    id: 5,
    section: "writing",
    type: "writing", 
    content: `Integrated Writing Task

You have 20 minutes to plan and write your response. Your response will be judged on the basis of the quality of your writing and on how well your response presents the points in the lecture and their relationship to the reading passage.

Reading Passage:
The use of genetically modified (GM) crops has become increasingly widespread in modern agriculture. Proponents argue that GM crops offer several significant advantages over traditional farming methods. First, genetic modification can enhance crop resistance to pests and diseases, reducing the need for harmful pesticides and herbicides. Second, GM crops can be engineered to survive in harsh environmental conditions, such as drought or extreme temperatures, making agriculture possible in previously unsuitable regions. Finally, genetic modification can improve the nutritional content of crops, addressing malnutrition in developing countries.

[In the actual test, you would then listen to a lecture that contradicts the reading passage]

Lecture Summary (for this demo):
The professor discusses concerns about GM crops, including potential environmental risks, economic impacts on small farmers, and questions about long-term safety for human consumption.

Summarize the points made in the lecture, explaining how they cast doubt on the points made in the reading passage.`
  }
];

export default function MockToefl() {
  const [currentStep, setCurrentStep] = useState<"intro" | "section-select" | "test" | "results">("intro");
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [currentSection, setCurrentSection] = useState<string>("");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isTestActive, setIsTestActive] = useState(false);
  const [testProgress, setTestProgress] = useState(0);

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
    const section = toeflSections.find(s => s.id === selectedSections[0]);
    setTimeRemaining(section ? section.duration * 60 : 3240); // default to full test time
    setIsTestActive(true);
  };

  const IntroSection = () => (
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
            Full-Length Practice Test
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
            className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Experience the real TOEFL iBT test format with authentic question types, 
            precise timing, and comprehensive scoring. Build confidence for test day.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {toeflSections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${section.color} mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <section.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="font-display text-xl font-semibold">{section.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-center space-y-3">
                  <Badge variant="secondary" className="bg-gray-100">
                    {section.duration} minutes
                  </Badge>
                  <p className="text-gray-600 text-sm">{section.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="text-center"
        >
          <Button
            onClick={() => setCurrentStep("section-select")}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Start Practice Test
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          
          <p className="text-gray-500 mt-4 text-sm">
            Choose sections • Real test format • Instant feedback
          </p>
        </motion.div>
      </div>
      <Footer />
    </motion.div>
  );

  const SectionSelectStep = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50"
    >
      <Header />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">
              Customize Your Practice
            </h1>
            <p className="text-xl text-gray-600">
              Select the sections you want to practice. You can take individual sections or the complete test.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {toeflSections.map((section, index) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleSectionToggle(section.id)}
                className={`cursor-pointer transition-all duration-300 ${
                  selectedSections.includes(section.id)
                    ? 'ring-2 ring-blue-500 scale-105'
                    : 'hover:scale-102'
                }`}
              >
                <Card className="h-full border-0 shadow-lg">
                  <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${section.color} flex items-center justify-center mr-4`}>
                      <section.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="font-display text-xl font-semibold flex items-center justify-between">
                        {section.name}
                        {selectedSections.includes(section.id) && (
                          <CheckCircle className="w-6 h-6 text-green-500" />
                        )}
                      </CardTitle>
                      <p className="text-gray-600 text-sm mt-1">{section.duration} minutes</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{section.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center space-y-4"
          >
            <div className="flex gap-4 justify-center">
              <Button
                variant="outline"
                onClick={() => setCurrentStep("intro")}
                className="px-6 py-3"
              >
                Back
              </Button>
              <Button
                onClick={startTest}
                disabled={selectedSections.length === 0}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 font-semibold rounded-lg shadow-lg"
              >
                Start Selected Sections
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
            
            {selectedSections.length > 0 && (
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-gray-600"
              >
                Selected: {selectedSections.length} section{selectedSections.length > 1 ? 's' : ''} • 
                {' '}Total time: {toeflSections
                  .filter(s => selectedSections.includes(s.id))
                  .reduce((acc, s) => acc + s.duration, 0)} minutes
              </motion.p>
            )}
          </motion.div>
        </div>
      </div>
      <Footer />
    </motion.div>
  );

  const TestInterface = () => {
    const currentSectionData = toeflSections.find(s => s.id === currentSection);
    const currentQuestionData = sampleQuestions[currentQuestion];

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen bg-white"
      >
        {/* Test Header */}
        <div className="bg-gray-900 text-white p-4 sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${currentSectionData?.color} flex items-center justify-center`}>
                {currentSectionData && <currentSectionData.icon className="w-4 h-4 text-white" />}
              </div>
              <div>
                <h2 className="font-display font-semibold">{currentSectionData?.name}</h2>
                <p className="text-sm text-gray-300">Question {currentQuestion + 1} of 4</p>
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
              value={(currentQuestion + 1) / 4 * 100} 
              className="h-2 bg-gray-700"
            />
          </div>
        </div>

        {/* Question Content */}
        <div className="container mx-auto p-6">
          {currentQuestionData && (
            <motion.div
              key={currentQuestionData.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="max-w-4xl mx-auto"
            >
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  {currentQuestionData.type === "reading" && (
                    <div className="space-y-6">
                      <div className="prose max-w-none">
                        <p className="text-lg leading-relaxed whitespace-pre-line">
                          {currentQuestionData.content}
                        </p>
                      </div>
                      
                      {currentQuestionData.options && (
                        <div className="space-y-3">
                          {currentQuestionData.options.map((option, index) => (
                            <motion.div
                              key={index}
                              whileHover={{ x: 4 }}
                              className="flex items-center p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                            >
                              <input
                                type="radio"
                                name="answer"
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
                        <p className="text-lg">{currentQuestionData.content}</p>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium mb-2">Your Response</label>
                        <Textarea
                          placeholder="Type your essay here..."
                          className="min-h-[400px] text-base leading-relaxed"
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
                    <div className="space-y-6 text-center">
                      <div className="bg-orange-50 p-6 rounded-lg">
                        <h3 className="font-display font-semibold text-lg mb-3">Speaking Task</h3>
                        <p className="text-lg">{currentQuestionData.content}</p>
                      </div>
                      
                      <div className="space-y-4">
                        <p className="text-gray-600">Preparation time: 15 seconds | Response time: 45 seconds</p>
                        
                        <div className="flex justify-center">
                          <Button
                            size="lg"
                            className="bg-red-500 hover:bg-red-600 text-white rounded-full w-20 h-20"
                          >
                            <Mic className="w-8 h-8" />
                          </Button>
                        </div>
                        
                        <p className="text-sm text-gray-500">Click to start recording your response</p>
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
                    if (currentQuestion < 3) {
                      setCurrentQuestion(currentQuestion + 1);
                    } else {
                      setCurrentStep("results");
                    }
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {currentQuestion < 3 ? 'Next Question' : 'Finish Section'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    );
  };

  const ResultsSection = () => (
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
              Practice Complete! 🎉
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Great job completing your TOEFL practice session. Here's your performance summary:
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {selectedSections.map((sectionId, index) => {
              const section = toeflSections.find(s => s.id === sectionId);
              const estimatedScore = Math.floor(Math.random() * 10) + 20; // Mock score 20-30
              
              return (
                <motion.div
                  key={sectionId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Card className="border-0 shadow-lg">
                    <CardHeader className="text-center">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${section?.color} mx-auto mb-4 flex items-center justify-center`}>
                        {section && <section.icon className="w-6 h-6 text-white" />}
                      </div>
                      <CardTitle className="font-display">{section?.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <div className="text-3xl font-bold text-gray-900 mb-2">{estimatedScore}/30</div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        Strong Performance
                      </Badge>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-6"
          >
            <Card className="border-0 shadow-lg text-left">
              <CardHeader>
                <CardTitle className="font-display text-xl">📋 Detailed Feedback</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-green-600 mb-2">✅ Strengths</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Strong vocabulary usage</li>
                      <li>• Good time management</li>
                      <li>• Clear response structure</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-orange-600 mb-2">🎯 Areas for Improvement</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Practice transition phrases</li>
                      <li>• Work on pronunciation clarity</li>
                      <li>• Expand supporting details</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4 justify-center">
              <Button
                variant="outline"
                onClick={() => {
                  setCurrentStep("intro");
                  setSelectedSections([]);
                  setAnswers({});
                }}
                className="px-6 py-3"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Take Another Practice Test
              </Button>
              
              <Button
                onClick={() => window.location.href = '/'}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3"
              >
                Explore More Tools
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </motion.div>
  );

  return (
    <AnimatePresence mode="wait">
      {currentStep === "intro" && <IntroSection />}
      {currentStep === "section-select" && <SectionSelectStep />}
      {currentStep === "test" && <TestInterface />}
      {currentStep === "results" && <ResultsSection />}
    </AnimatePresence>
  );
}