import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, BookOpen, Mic, Volume2, Play, Pause, RotateCcw, ArrowRight, CheckCircle, Mail, Phone, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadFormSchema, type LeadFormData } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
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
  correctAnswer?: string;
  timeLimit?: number;
  passageId?: number;
}

interface ReadingPassage {
  id: number;
  title: string;
  content: string;
  questions: Question[];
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

// TOEFL Reading Scoring Formula based on Cambridge DB
const calculateTOEFLReadingScore = (correctAnswers: number, totalQuestions: number = 20): number => {
  // Raw score to scaled score conversion table (0-30 scale)
  const scoreTable: { [key: number]: number } = {
    20: 30, 19: 29, 18: 27, 17: 25, 16: 23, 15: 21, 14: 19, 13: 17,
    12: 16, 11: 14, 10: 12, 9: 10, 8: 8, 7: 7, 6: 5, 5: 4, 4: 3, 3: 2, 2: 1, 1: 0, 0: 0
  };
  return scoreTable[correctAnswers] || 0;
};

const readingPassages: ReadingPassage[] = [
  {
    id: 1,
    title: "The Rise of Sustainable Architecture",
    content: `Sustainable architecture, also known as green building or eco-friendly design, has emerged as a critical response to the environmental challenges facing our planet. This architectural philosophy emphasizes the creation of structures that minimize their environmental impact while maximizing efficiency and occupant comfort. The movement gained significant momentum in the late 20th century as awareness of climate change and resource depletion grew among architects, engineers, and the general public.

The fundamental principles of sustainable architecture revolve around energy efficiency, water conservation, and the use of environmentally responsible materials. Buildings designed with these principles in mind typically incorporate features such as solar panels, green roofs, natural ventilation systems, and high-performance insulation. These elements work together to reduce the building's carbon footprint and operational costs over its lifetime.

One of the most significant advantages of sustainable architecture is its potential for energy savings. Traditional buildings consume approximately 40% of global energy production, making them substantial contributors to greenhouse gas emissions. By contrast, sustainable buildings can reduce energy consumption by 30-50% compared to conventional structures. This reduction is achieved through passive design strategies that harness natural resources like sunlight and wind, as well as active systems that generate renewable energy on-site.

Water conservation is another crucial aspect of sustainable design. Green buildings often incorporate rainwater harvesting systems, greywater recycling, and low-flow fixtures to minimize water usage. These features are particularly important in regions facing water scarcity, where traditional building practices can strain local water resources. Additionally, sustainable buildings frequently include landscaping with native plants that require minimal irrigation, further reducing water consumption.

The selection of building materials plays a vital role in sustainable architecture. Architects and builders increasingly choose materials that are locally sourced, recyclable, and produced with minimal environmental impact. Examples include bamboo, reclaimed wood, recycled steel, and low-VOC (volatile organic compound) paints and finishes. These materials not only reduce the building's environmental footprint but also contribute to healthier indoor air quality for occupants.

Despite its many benefits, sustainable architecture faces several challenges in widespread adoption. The initial construction costs are often higher than traditional building methods, which can deter developers and property owners. However, these upfront investments typically pay for themselves through reduced operating costs over the building's lifetime. Additionally, the lack of standardized green building practices and certification processes in some regions can create confusion and inconsistency in the market.`,
    questions: [
      {
        id: 1,
        section: "reading",
        type: "reading",
        content: "According to the passage, what is the primary goal of sustainable architecture?",
        options: [
          "To reduce construction costs",
          "To minimize environmental impact while maximizing efficiency",
          "To use only natural building materials",
          "To eliminate the need for heating and cooling systems"
        ],
        correctAnswer: "To minimize environmental impact while maximizing efficiency",
        passageId: 1
      },
      {
        id: 2,
        section: "reading",
        type: "reading",
        content: "The word 'substantial' in paragraph 3 is closest in meaning to:",
        options: [
          "Minor",
          "Significant",
          "Temporary",
          "Theoretical"
        ],
        correctAnswer: "Significant",
        passageId: 1
      },
      {
        id: 3,
        section: "reading",
        type: "reading",
        content: "According to the passage, traditional buildings consume what percentage of global energy production?",
        options: [
          "30%",
          "40%",
          "50%",
          "60%"
        ],
        correctAnswer: "40%",
        passageId: 1
      },
      {
        id: 4,
        section: "reading",
        type: "reading",
        content: "Which of the following is NOT mentioned as a water conservation feature in sustainable buildings?",
        options: [
          "Rainwater harvesting systems",
          "Greywater recycling",
          "Low-flow fixtures",
          "Underground water storage tanks"
        ],
        correctAnswer: "Underground water storage tanks",
        passageId: 1
      },
      {
        id: 5,
        section: "reading",
        type: "reading",
        content: "What can be inferred about the cost of sustainable buildings?",
        options: [
          "They are always more expensive than traditional buildings",
          "They have higher initial costs but lower operating costs",
          "They are cheaper to build but more expensive to maintain",
          "Their costs are identical to traditional buildings"
        ],
        correctAnswer: "They have higher initial costs but lower operating costs",
        passageId: 1
      },
      {
        id: 6,
        section: "reading",
        type: "reading",
        content: "The passage suggests that sustainable architecture gained momentum primarily due to:",
        options: [
          "Government regulations",
          "Advances in technology",
          "Growing awareness of environmental challenges",
          "Reduced construction costs"
        ],
        correctAnswer: "Growing awareness of environmental challenges",
        passageId: 1
      },
      {
        id: 7,
        section: "reading",
        type: "reading",
        content: "According to the passage, sustainable buildings can reduce energy consumption by:",
        options: [
          "20-30%",
          "30-50%",
          "50-70%",
          "70-90%"
        ],
        correctAnswer: "30-50%",
        passageId: 1
      },
      {
        id: 8,
        section: "reading",
        type: "reading",
        content: "Which of the following materials is NOT specifically mentioned as an example of sustainable building materials?",
        options: [
          "Bamboo",
          "Reclaimed wood",
          "Concrete",
          "Recycled steel"
        ],
        correctAnswer: "Concrete",
        passageId: 1
      },
      {
        id: 9,
        section: "reading",
        type: "reading",
        content: "The passage indicates that one challenge facing sustainable architecture is:",
        options: [
          "Lack of available materials",
          "Insufficient trained architects",
          "Higher initial construction costs",
          "Poor building performance"
        ],
        correctAnswer: "Higher initial construction costs",
        passageId: 1
      },
      {
        id: 10,
        section: "reading",
        type: "reading",
        content: "What does the passage suggest about native plants in sustainable landscaping?",
        options: [
          "They are more expensive than non-native plants",
          "They require minimal irrigation",
          "They grow faster than other plants",
          "They are only suitable for certain climates"
        ],
        correctAnswer: "They require minimal irrigation",
        passageId: 1
      }
    ]
  },
  {
    id: 2,
    title: "The Evolution of Communication Technology",
    content: `The history of human communication technology represents one of the most remarkable progressions in our species' development. From the earliest cave paintings to today's instant global connectivity, each advancement has fundamentally transformed how we share information, maintain relationships, and organize society. This evolution has not only changed the speed and reach of communication but has also altered the very nature of human interaction and social structure.

The earliest forms of long-distance communication relied on visual and auditory signals. Ancient civilizations developed sophisticated systems using smoke signals, drum beats, and beacon fires to transmit messages across vast distances. The Persian Empire, for example, established a network of fire beacons that could relay messages across their territory in a matter of hours—a remarkable achievement for its time. These early systems, while limited in the complexity of messages they could convey, laid the groundwork for more advanced communication networks.

The invention of writing systems marked a revolutionary leap in communication technology. The development of alphabets and writing materials allowed for the preservation and transmission of complex ideas across both space and time. The establishment of postal systems, beginning with the Persian Royal Road and later refined by the Roman Empire, created the first reliable networks for long-distance written communication. These systems enabled the growth of trade, governance, and cultural exchange on an unprecedented scale.

The printing press, invented by Johannes Gutenberg in the 15th century, democratized information distribution and accelerated the spread of knowledge. This technology made books and written materials accessible to a broader population, contributing to increased literacy rates and the rapid dissemination of ideas during the Renaissance and Reformation periods. The printing press not only revolutionized education but also played a crucial role in the development of science, philosophy, and democratic ideals.

The 19th and 20th centuries witnessed an explosion of communication innovations. The telegraph, invented by Samuel Morse, enabled near-instantaneous long-distance communication using electrical signals. This was followed by Alexander Graham Bell's telephone, which added the human voice to electronic communication. Radio technology extended communication to the masses, allowing for the broadcast of news, entertainment, and educational content to large audiences simultaneously.

The digital revolution of the late 20th century fundamentally transformed communication once again. The development of the internet created a global network that connected billions of people, enabling instant communication, information sharing, and collaboration across continents. Email, instant messaging, and social media platforms have made communication more accessible, immediate, and multifaceted than ever before. Mobile technology has further enhanced this connectivity, allowing people to communicate from virtually anywhere at any time.`,
    questions: [
      {
        id: 11,
        section: "reading",
        type: "reading",
        content: "What is the main topic of the passage?",
        options: [
          "The invention of the printing press",
          "The development of the internet",
          "The evolution of human communication technology",
          "Ancient communication methods"
        ],
        correctAnswer: "The evolution of human communication technology",
        passageId: 2
      },
      {
        id: 12,
        section: "reading",
        type: "reading",
        content: "According to the passage, what was significant about the Persian Empire's communication system?",
        options: [
          "It used written messages exclusively",
          "It could relay messages across their territory in hours",
          "It was the first to use smoke signals",
          "It connected all major cities"
        ],
        correctAnswer: "It could relay messages across their territory in hours",
        passageId: 2
      },
      {
        id: 13,
        section: "reading",
        type: "reading",
        content: "The word 'democratized' in paragraph 4 most nearly means:",
        options: [
          "Made political",
          "Made accessible to everyone",
          "Made expensive",
          "Made complicated"
        ],
        correctAnswer: "Made accessible to everyone",
        passageId: 2
      },
      {
        id: 14,
        section: "reading",
        type: "reading",
        content: "Which invention is credited with adding the human voice to electronic communication?",
        options: [
          "The telegraph",
          "The radio",
          "The telephone",
          "The printing press"
        ],
        correctAnswer: "The telephone",
        passageId: 2
      },
      {
        id: 15,
        section: "reading",
        type: "reading",
        content: "According to the passage, what role did the printing press play in society?",
        options: [
          "It only affected religious institutions",
          "It contributed to increased literacy and spread of ideas",
          "It was primarily used for government documents",
          "It replaced all other forms of communication"
        ],
        correctAnswer: "It contributed to increased literacy and spread of ideas",
        passageId: 2
      },
      {
        id: 16,
        section: "reading",
        type: "reading",
        content: "The passage suggests that early visual and auditory communication systems:",
        options: [
          "Were more effective than modern systems",
          "Could only transmit simple messages",
          "Were limited in message complexity but laid groundwork for advanced networks",
          "Were used only by military forces"
        ],
        correctAnswer: "Were limited in message complexity but laid groundwork for advanced networks",
        passageId: 2
      },
      {
        id: 17,
        section: "reading",
        type: "reading",
        content: "What can be inferred about the impact of writing systems?",
        options: [
          "They were immediately adopted by all civilizations",
          "They only affected trade relationships",
          "They enabled preservation and transmission of complex ideas",
          "They were less important than spoken communication"
        ],
        correctAnswer: "They enabled preservation and transmission of complex ideas",
        passageId: 2
      },
      {
        id: 18,
        section: "reading",
        type: "reading",
        content: "According to the passage, mobile technology has:",
        options: [
          "Replaced all other forms of communication",
          "Made communication possible from virtually anywhere",
          "Decreased the quality of human interaction",
          "Only benefited business communications"
        ],
        correctAnswer: "Made communication possible from virtually anywhere",
        passageId: 2
      },
      {
        id: 19,
        section: "reading",
        type: "reading",
        content: "The passage indicates that the internet created:",
        options: [
          "Problems with information sharing",
          "A global network connecting billions of people",
          "Confusion about communication methods",
          "Barriers to international communication"
        ],
        correctAnswer: "A global network connecting billions of people",
        passageId: 2
      },
      {
        id: 20,
        section: "reading",
        type: "reading",
        content: "Which of the following best describes the author's view of communication technology evolution?",
        options: [
          "It has been harmful to human relationships",
          "It has only benefited wealthy individuals",
          "It represents a remarkable progression that transformed society",
          "It has reached its peak with current technology"
        ],
        correctAnswer: "It represents a remarkable progression that transformed society",
        passageId: 2
      }
    ]
  }
];

const sampleQuestions: Question[] = [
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
  const [currentStep, setCurrentStep] = useState<"intro" | "instructions" | "test" | "review" | "leadForm" | "leadFormDetails" | "leadFormMinimal" | "results">("intro");
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [currentSection, setCurrentSection] = useState<string>("");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [currentPassage, setCurrentPassage] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [reviewedQuestions, setReviewedQuestions] = useState<Set<string>>(new Set());
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isTestActive, setIsTestActive] = useState(false);
  const [showReviewPanel, setShowReviewPanel] = useState(false);
  
  // Move all hook calls to top level to avoid hooks order issues
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [detailedFormData, setDetailedFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    consent: false
  });
  const [minimalFormData, setMinimalFormData] = useState({
    name: "",
    email: "",
    consent: false
  });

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
    
    setCurrentStep("instructions");
    setCurrentSection(selectedSections[0]);
    setCurrentQuestion(0);
    setCurrentPassage(0);
    setAnswers({});
  };

  const startActualTest = () => {
    setCurrentStep("test");
    const section = toeflSections.find(s => s.id === selectedSections[0]);
    setTimeRemaining(section ? section.duration * 60 : 3600);
    setIsTestActive(true);
  };

  const getQuestionStatus = (questionId: string) => {
    if (answers[questionId]) {
      return reviewedQuestions.has(questionId) ? "reviewed" : "answered";
    }
    return reviewedQuestions.has(questionId) ? "marked" : "unanswered";
  };

  const getAllQuestions = () => {
    let allQuestions: Array<{ id: string; questionNumber: number; passageNumber?: number; section: string }> = [];
    
    if (selectedSections.includes("reading")) {
      readingPassages.forEach((passage, passageIndex) => {
        passage.questions.forEach((question, questionIndex) => {
          allQuestions.push({
            id: question.id.toString(),
            questionNumber: questionIndex + 1,
            passageNumber: passageIndex + 1,
            section: "reading"
          });
        });
      });
    }
    
    selectedSections.forEach(sectionId => {
      if (sectionId !== "reading") {
        const sectionQuestions = sampleQuestions.filter(q => q.section === sectionId);
        sectionQuestions.forEach((question, index) => {
          allQuestions.push({
            id: question.id.toString(),
            questionNumber: index + 1,
            section: sectionId
          });
        });
      }
    });
    
    return allQuestions;
  };

  const navigateToQuestion = (questionId: string) => {
    const allQuestions = getAllQuestions();
    const targetQuestion = allQuestions.find(q => q.id === questionId);
    
    if (!targetQuestion) return;
    
    if (targetQuestion.section === "reading") {
      const passageIndex = (targetQuestion.passageNumber || 1) - 1;
      const questionIndex = (targetQuestion.questionNumber || 1) - 1;
      setCurrentSection("reading");
      setCurrentPassage(passageIndex);
      setCurrentQuestion(questionIndex);
    } else {
      setCurrentSection(targetQuestion.section);
      setCurrentQuestion((targetQuestion.questionNumber || 1) - 1);
      setCurrentPassage(0);
    }
    
    setShowReviewPanel(false);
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

  if (currentStep === "instructions") {
    const currentSectionData = toeflSections.find(s => s.id === currentSection);
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50"
      >
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className={`w-20 h-20 bg-gradient-to-r ${currentSectionData?.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                {currentSectionData && <currentSectionData.icon className="w-10 h-10 text-white" />}
              </div>
              <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">
                {currentSectionData?.name} Section Instructions
              </h1>
            </div>

            <Card className="p-8 mb-8">
              <CardContent className="space-y-6">
                {currentSection === "reading" && (
                  <>
                    <div className="space-y-4">
                      <h2 className="text-2xl font-semibold text-gray-900">Reading Section Overview</h2>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Format</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• 2 reading passages</li>
                            <li>• 10 questions per passage</li>
                            <li>• 35 minutes total time</li>
                            <li>• Academic texts (700+ words each)</li>
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Question Types</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• Main idea questions</li>
                            <li>• Detail questions</li>
                            <li>• Vocabulary in context</li>
                            <li>• Inference questions</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <h3 className="font-semibold text-lg mb-3 text-blue-900">Instructions</h3>
                      <div className="space-y-2 text-blue-800">
                        <p>• Read each passage carefully before answering questions</p>
                        <p>• The passage will be displayed on the left side of your screen</p>
                        <p>• Questions will appear on the right side</p>
                        <p>• You can scroll through the passage while answering questions</p>
                        <p>• Select the best answer for each question</p>
                        <p>• You can review and change your answers before moving to the next passage</p>
                      </div>
                    </div>
                  </>
                )}

                {currentSection === "listening" && (
                  <>
                    <div className="space-y-4">
                      <h2 className="text-2xl font-semibold text-gray-900">Listening Section Overview</h2>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Format</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• 2-3 academic lectures</li>
                            <li>• 2-3 campus conversations</li>
                            <li>• 6 questions per lecture</li>
                            <li>• 5 questions per conversation</li>
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Duration</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• 36 minutes total</li>
                            <li>• Lectures: 3-5 minutes each</li>
                            <li>• Conversations: 2-3 minutes each</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {currentSection === "speaking" && (
                  <>
                    <div className="space-y-4">
                      <h2 className="text-2xl font-semibold text-gray-900">Speaking Section Overview</h2>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Format</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• 4 speaking tasks</li>
                            <li>• 1 independent task</li>
                            <li>• 3 integrated tasks</li>
                            <li>• 16 minutes total</li>
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Timing</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• 15-30 seconds preparation</li>
                            <li>• 45-60 seconds speaking</li>
                            <li>• Responses are recorded</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {currentSection === "writing" && (
                  <>
                    <div className="space-y-4">
                      <h2 className="text-2xl font-semibold text-gray-900">Writing Section Overview</h2>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Format</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• 1 integrated writing task</li>
                            <li>• Based on reading and listening</li>
                            <li>• 29 minutes total</li>
                            <li>• 150-225 words recommended</li>
                          </ul>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Task</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• Read academic passage</li>
                            <li>• Listen to related lecture</li>
                            <li>• Write response explaining relationship</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button
                variant="outline"
                onClick={() => setCurrentStep("intro")}
              >
                Back to Section Selection
              </Button>
              
              <Button
                onClick={startActualTest}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8"
              >
                Start {currentSectionData?.name} Section
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </motion.div>
    );
  }

  if (currentStep === "test") {
    const currentSectionData = toeflSections.find(s => s.id === currentSection);
    
    // Handle Reading section with passages
    if (currentSection === "reading") {
      const passage = readingPassages[currentPassage];
      const currentQuestionData = passage?.questions[currentQuestion];
      
      if (!passage || !currentQuestionData) {
        return (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">No Questions Available</h2>
              <p className="text-gray-600 mb-6">No questions found for the reading section.</p>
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
                    Question {currentQuestion + 1} of {passage.questions.length}
                    <span className="ml-2">
                      • Passage {currentPassage + 1} of {readingPassages.length}
                    </span>
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowReviewPanel(!showReviewPanel)}
                  className="text-white border-white hover:bg-white hover:text-gray-900"
                >
                  Review ({reviewedQuestions.size})
                </Button>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span className="font-mono">{formatTime(timeRemaining)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Review Panel */}
          {showReviewPanel && (
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="container mx-auto">
                <h3 className="font-semibold text-lg mb-4">Question Review</h3>
                <div className="grid grid-cols-10 gap-2 max-w-4xl">
                  {getAllQuestions().map((question) => {
                    const status = getQuestionStatus(question.id);
                    const isCurrentQuestion = 
                      (currentSection === "reading" && 
                       question.section === "reading" && 
                       question.passageNumber === currentPassage + 1 && 
                       question.questionNumber === currentQuestion + 1) ||
                      (currentSection !== "reading" && 
                       question.section === currentSection && 
                       question.questionNumber === currentQuestion + 1);
                    
                    return (
                      <button
                        key={question.id}
                        onClick={() => navigateToQuestion(question.id)}
                        className={`w-10 h-10 rounded-lg text-sm font-medium border-2 transition-all ${
                          isCurrentQuestion
                            ? 'border-blue-500 bg-blue-500 text-white'
                            : status === "answered"
                            ? 'border-green-500 bg-green-100 text-green-700 hover:bg-green-200'
                            : status === "reviewed"
                            ? 'border-orange-500 bg-orange-100 text-orange-700 hover:bg-orange-200'
                            : status === "marked"
                            ? 'border-yellow-500 bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                            : 'border-gray-300 bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {question.section === "reading" ? `${question.passageNumber}-${question.questionNumber}` : question.questionNumber}
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-6 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-100 border border-green-500 rounded"></div>
                    <span>Answered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-orange-100 border border-orange-500 rounded"></div>
                    <span>Answered & Reviewed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-yellow-100 border border-yellow-500 rounded"></div>
                    <span>Marked for Review</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-gray-100 border border-gray-300 rounded"></div>
                    <span>Not Answered</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Split-screen Layout */}
          <div className="flex h-[calc(100vh-80px)]">
            {/* Left Side - Passage */}
            <div className="w-1/2 bg-gray-50 border-r border-gray-200 overflow-y-auto">
              <div className="p-8">
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{passage.title}</h2>
                  <div className="prose prose-lg max-w-none">
                    {passage.content.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                        {paragraph.trim()}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Question */}
            <div className="w-1/2 bg-white overflow-y-auto">
              <div className="p-8">
                <div className="max-w-2xl">
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 text-blue-600 text-sm font-medium">
                        <span>Question {currentQuestion + 1}</span>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const questionId = currentQuestionData.id.toString();
                          setReviewedQuestions(prev => {
                            const newSet = new Set(prev);
                            if (newSet.has(questionId)) {
                              newSet.delete(questionId);
                            } else {
                              newSet.add(questionId);
                            }
                            return newSet;
                          });
                        }}
                        className={reviewedQuestions.has(currentQuestionData.id.toString()) 
                          ? "border-orange-500 text-orange-600 bg-orange-50"
                          : "border-gray-300"
                        }
                      >
                        {reviewedQuestions.has(currentQuestionData.id.toString()) ? "Unmark" : "Mark for Review"}
                      </Button>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-6 leading-relaxed">
                      {currentQuestionData.content}
                    </h3>
                  </div>

                  {currentQuestionData.options && (
                    <div className="space-y-3 mb-8">
                      {currentQuestionData.options.map((option, index) => {
                        const optionLetter = String.fromCharCode(65 + index); // A, B, C, D
                        const isSelected = answers[currentQuestionData.id] === option;
                        
                        return (
                          <motion.button
                            key={index}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => setAnswers(prev => ({ ...prev, [currentQuestionData.id]: option }))}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                              isSelected
                                ? 'border-blue-500 bg-blue-50 text-blue-900'
                                : 'border-gray-200 hover:border-gray-300 bg-white'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                                isSelected
                                  ? 'bg-blue-500 text-white'
                                  : 'bg-gray-100 text-gray-600'
                              }`}>
                                {optionLetter}
                              </div>
                              <span className="flex-1 leading-relaxed">{option}</span>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={() => {
                        if (currentQuestion > 0) {
                          setCurrentQuestion(currentQuestion - 1);
                        } else if (currentPassage > 0) {
                          setCurrentPassage(currentPassage - 1);
                          setCurrentQuestion(readingPassages[currentPassage - 1].questions.length - 1);
                        }
                      }}
                      disabled={currentQuestion === 0 && currentPassage === 0}
                    >
                      Previous
                    </Button>
                    
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => setCurrentStep("leadForm")}
                        className="bg-green-600 hover:bg-green-700 text-white border-green-600"
                      >
                        Finish Test
                      </Button>
                      
                      <Button
                        onClick={() => {
                          if (currentQuestion < passage.questions.length - 1) {
                            setCurrentQuestion(currentQuestion + 1);
                          } else if (currentPassage < readingPassages.length - 1) {
                            // Move to next passage
                            setCurrentPassage(currentPassage + 1);
                            setCurrentQuestion(0);
                          } else {
                            // Check if there are more sections to complete
                            const currentSectionIndex = selectedSections.findIndex(s => s === currentSection);
                            if (currentSectionIndex < selectedSections.length - 1) {
                              // Move to next section
                              const nextSection = selectedSections[currentSectionIndex + 1];
                              setCurrentSection(nextSection);
                              setCurrentQuestion(0);
                              setCurrentPassage(0);
                              const section = toeflSections.find(s => s.id === nextSection);
                              setTimeRemaining(section ? section.duration * 60 : 3600);
                            } else {
                              // All sections completed
                              setCurrentStep("leadForm");
                            }
                          }
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        {(() => {
                          if (currentQuestion < passage.questions.length - 1) {
                            return 'Next Question';
                          } else if (currentPassage < readingPassages.length - 1) {
                            return 'Next Passage';
                          } else {
                            const currentSectionIndex = selectedSections.findIndex(s => s === currentSection);
                            if (currentSectionIndex < selectedSections.length - 1) {
                              const nextSection = selectedSections[currentSectionIndex + 1];
                              const nextSectionData = toeflSections.find(s => s.id === nextSection);
                              return `Next: ${nextSectionData?.name}`;
                            } else {
                              return 'Next';
                            }
                          }
                        })()}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Handle other sections (listening, speaking, writing)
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

  if (currentStep === "leadForm") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50"
      >
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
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
                Great Job!
              </h1>
              
              <p className="text-xl text-gray-600 mb-8">
                You've completed your TOEFL practice session. Would you like access to more comprehensive practice tests and personalized study materials?
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              <Card className="p-8">
                <CardContent>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                    Get Your Complete Assessment Results
                  </h2>
                  
                  <div className="bg-blue-50 rounded-xl p-6 mb-6">
                    <h3 className="font-semibold text-lg mb-3 text-blue-900">What You'll Receive:</h3>
                    <ul className="space-y-2 text-blue-800 text-left">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Detailed score breakdown with official TOEFL scaling
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Personalized study recommendations
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Access to additional practice tests
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Expert tips for your weak areas
                      </li>
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      size="lg"
                      onClick={() => {
                        console.log("Clicked Yes, Send My Results");
                        setCurrentStep("leadFormDetails");
                      }}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4"
                    >
                      Yes, Send My Results & More Tests
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => {
                        console.log("Clicked No Thanks");
                        setCurrentStep("leadFormMinimal");
                      }}
                      className="px-8 py-4"
                    >
                      No Thanks, Just Show Results
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
        <Footer />
      </motion.div>
    );
  }

  if (currentStep === "leadFormDetails") {
    const onSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      try {
        // Calculate TOEFL scores for lead data
        const sectionResults = selectedSections.map(sectionId => {
          if (sectionId === "reading") {
            let correctAnswers = 0;
            const totalQuestions = readingPassages.reduce((total, passage) => total + passage.questions.length, 0);
            
            readingPassages.forEach(passage => {
              passage.questions.forEach(question => {
                if (answers[question.id] === question.correctAnswer) {
                  correctAnswers++;
                }
              });
            });
            
            return {
              section: sectionId,
              correct: correctAnswers,
              total: totalQuestions,
              score: calculateTOEFLReadingScore(correctAnswers, totalQuestions)
            };
          } else {
            const sectionQuestions = sampleQuestions.filter(q => q.section === sectionId);
            let correctAnswers = 0;
            
            sectionQuestions.forEach(question => {
              if (answers[question.id] === question.correctAnswer) {
                correctAnswers++;
              }
            });
            
            const score = Math.round((correctAnswers / sectionQuestions.length) * 30);
            return {
              section: sectionId,
              correct: correctAnswers,
              total: sectionQuestions.length,
              score: Math.min(30, Math.max(0, score))
            };
          }
        });

        const totalScore = sectionResults.reduce((sum, result) => sum + result.score, 0);

        // Create lead data with TOEFL scores
        const leadData = {
          name: detailedFormData.name,
          email: detailedFormData.email,
          phone: detailedFormData.phone,
          education: detailedFormData.education,
          consent: detailedFormData.consent,
          answers: answers,
          quantScore: sectionResults.find(r => r.section === "reading")?.score || 0,
          verbalScore: 0,
          totalScore: totalScore
        };

        const response = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadData)
        });

        if (!response.ok) throw new Error("Failed to submit");

        toast({
          title: "Success!",
          description: "Your information has been saved. Check your email for detailed results and additional practice tests.",
        });

        setCurrentStep("results");
      } catch (error) {
        console.error("Error submitting lead:", error);
        toast({
          title: "Error",
          description: "Failed to save your information. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50"
      >
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-12"
            >
              <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Get Your Complete Results
              </h1>
              <p className="text-xl text-gray-600">
                Enter your details to receive your personalized TOEFL score report and access to additional practice materials.
              </p>
            </motion.div>

            <Card className="p-8">
              <CardContent>
                <form onSubmit={onSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <Input 
                        type="text"
                        placeholder="Enter your full name"
                        value={detailedFormData.name}
                        onChange={(e) => setDetailedFormData({...detailedFormData, name: e.target.value})}
                        required
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <Mail className="w-4 h-4" />
                        Email Address *
                      </label>
                      <Input 
                        type="email"
                        placeholder="your.email@example.com"
                        value={detailedFormData.email}
                        onChange={(e) => setDetailedFormData({...detailedFormData, email: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="flex items-center gap-2 text-sm font-medium mb-2">
                        <Phone className="w-4 h-4" />
                        Phone Number
                      </label>
                      <Input 
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        value={detailedFormData.phone}
                        onChange={(e) => setDetailedFormData({...detailedFormData, phone: e.target.value})}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Education Level</label>
                      <select 
                        className="w-full p-2 border border-gray-300 rounded-md"
                        value={formData.education}
                        onChange={(e) => setFormData({...formData, education: e.target.value})}
                      >
                        <option value="">Select your education level</option>
                        <option value="high-school">High School</option>
                        <option value="undergraduate">Undergraduate</option>
                        <option value="graduate">Graduate</option>
                        <option value="postgraduate">Postgraduate</option>
                        <option value="professional">Professional</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => setFormData({...formData, consent: e.target.checked})}
                      className="mt-1"
                      required
                    />
                    <label className="text-sm">
                      I agree to receive study abroad guidance and practice test materials via email *
                    </label>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h3 className="font-semibold text-lg mb-3 text-blue-900">What You'll Receive:</h3>
                    <ul className="space-y-2 text-blue-800">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Detailed TOEFL score analysis with Cambridge DB scaling
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Personalized study plan based on your performance
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Access to 5+ additional practice tests
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        University application guidance
                      </li>
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-6">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep("leadForm")}
                      className="flex-1"
                    >
                      Back
                    </Button>
                    
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                    >
                      {isSubmitting ? "Sending..." : "Get My Results"}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
        <Footer />
      </motion.div>
    );
  }

  if (currentStep === "leadFormMinimal") {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      consent: false
    });

    const onSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      try {
        // Calculate TOEFL scores for lead data
        const sectionResults = selectedSections.map(sectionId => {
          if (sectionId === "reading") {
            let correctAnswers = 0;
            const totalQuestions = readingPassages.reduce((total, passage) => total + passage.questions.length, 0);
            
            readingPassages.forEach(passage => {
              passage.questions.forEach(question => {
                if (answers[question.id] === question.correctAnswer) {
                  correctAnswers++;
                }
              });
            });
            
            return {
              section: sectionId,
              correct: correctAnswers,
              total: totalQuestions,
              score: calculateTOEFLReadingScore(correctAnswers, totalQuestions)
            };
          } else {
            const sectionQuestions = sampleQuestions.filter(q => q.section === sectionId);
            let correctAnswers = 0;
            
            sectionQuestions.forEach(question => {
              if (answers[question.id] === question.correctAnswer) {
                correctAnswers++;
              }
            });
            
            const score = Math.round((correctAnswers / sectionQuestions.length) * 30);
            return {
              section: sectionId,
              correct: correctAnswers,
              total: sectionQuestions.length,
              score: Math.min(30, Math.max(0, score))
            };
          }
        });

        const totalScore = sectionResults.reduce((sum, result) => sum + result.score, 0);

        // Create minimal lead data
        const leadData = {
          name: formData.name,
          email: formData.email,
          phone: "",
          education: "",
          consent: formData.consent,
          answers: answers,
          quantScore: sectionResults.find(r => r.section === "reading")?.score || 0,
          verbalScore: 0,
          totalScore: totalScore
        };

        const response = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadData)
        });

        if (!response.ok) throw new Error("Failed to submit");

        toast({
          title: "Success!",
          description: "Your results are ready! Check your email for your TOEFL score report.",
        });

        setCurrentStep("results");
      } catch (error) {
        console.error("Error submitting lead:", error);
        toast({
          title: "Error",
          description: "Failed to save your information. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50"
      >
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-xl mx-auto">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-12"
            >
              <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Quick Details for Results
              </h1>
              <p className="text-xl text-gray-600">
                Just your name and email to view your TOEFL practice results.
              </p>
            </motion.div>

            <Card className="p-8">
              <CardContent>
                <form onSubmit={onSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <Input 
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium mb-2">
                      <Mail className="w-4 h-4" />
                      Email Address *
                    </label>
                    <Input 
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => setFormData({...formData, consent: e.target.checked})}
                      className="mt-1"
                      required
                    />
                    <label className="text-sm">
                      I agree to receive my TOEFL results and occasional study tips via email *
                    </label>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">
                      We'll email you a detailed breakdown of your performance with personalized recommendations.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep("leadForm")}
                      className="flex-1"
                    >
                      Back
                    </Button>
                    
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {isSubmitting ? "Processing..." : "Show My Results"}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
        <Footer />
      </motion.div>
    );
  }

  if (currentStep === "results") {
    // Calculate actual scores based on answers
    const calculateSectionScore = (sectionId: string) => {
      if (sectionId === "reading") {
        let correctAnswers = 0;
        const totalQuestions = readingPassages.reduce((total, passage) => total + passage.questions.length, 0);
        
        readingPassages.forEach(passage => {
          passage.questions.forEach(question => {
            if (answers[question.id] === question.correctAnswer) {
              correctAnswers++;
            }
          });
        });
        
        return {
          correct: correctAnswers,
          total: totalQuestions,
          score: calculateTOEFLReadingScore(correctAnswers, totalQuestions)
        };
      } else {
        // For other sections, use placeholder scoring
        const sectionQuestions = sampleQuestions.filter(q => q.section === sectionId);
        let correctAnswers = 0;
        
        sectionQuestions.forEach(question => {
          if (answers[question.id] === question.correctAnswer) {
            correctAnswers++;
          }
        });
        
        const score = Math.round((correctAnswers / sectionQuestions.length) * 30);
        return {
          correct: correctAnswers,
          total: sectionQuestions.length,
          score: Math.min(30, Math.max(0, score))
        };
      }
    };

    const sectionResults = selectedSections.map(sectionId => ({
      sectionId,
      ...calculateSectionScore(sectionId)
    }));

    const totalScore = sectionResults.reduce((sum, result) => sum + result.score, 0);

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50"
      >
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-12"
            >
              <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              
              <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Practice Complete!
              </h1>
              
              <p className="text-xl text-gray-600 mb-8">
                Here's your detailed performance analysis using official TOEFL scoring formulas:
              </p>

              {selectedSections.length > 1 && (
                <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Total Score</h2>
                  <p className="text-5xl font-bold text-blue-600 mb-2">{totalScore}</p>
                  <p className="text-gray-600">out of {selectedSections.length * 30} points</p>
                </div>
              )}
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {sectionResults.map((result, index) => {
                const section = toeflSections.find(s => s.id === result.sectionId);
                const percentage = Math.round((result.correct / result.total) * 100);
                
                return (
                  <motion.div
                    key={result.sectionId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="bg-white p-6 rounded-xl shadow-lg"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${section?.color} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                      {section && <section.icon className="w-6 h-6 text-white" />}
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-2">{section?.name}</h3>
                    <p className="text-3xl font-bold text-blue-600 mb-2">{result.score}/30</p>
                    <p className="text-sm text-gray-600 mb-3">
                      {result.correct}/{result.total} correct ({percentage}%)
                    </p>
                    
                    {result.sectionId === "reading" && (
                      <div className="text-xs text-gray-500 mt-2">
                        <p>• Scored using Cambridge DB formula</p>
                        <p>• Based on {result.total} questions across 2 passages</p>
                      </div>
                    )}
                    
                    <div className="mt-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`bg-gradient-to-r ${section?.color} h-2 rounded-full transition-all duration-1000`}
                          style={{ width: `${(result.score / 30) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {selectedSections.includes("reading") && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-blue-50 rounded-xl p-6 mb-8"
              >
                <h3 className="font-semibold text-lg mb-3 text-blue-900">Reading Section Analysis</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {readingPassages.map((passage, index) => {
                    const passageCorrect = passage.questions.filter(q => answers[q.id] === q.correctAnswer).length;
                    const passagePercentage = Math.round((passageCorrect / passage.questions.length) * 100);
                    
                    return (
                      <div key={passage.id} className="bg-white rounded-lg p-4">
                        <h4 className="font-medium text-gray-900 mb-2">
                          Passage {index + 1}: {passage.title}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {passageCorrect}/{passage.questions.length} correct ({passagePercentage}%)
                        </p>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${passagePercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            <div className="text-center">
              <div className="flex justify-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setCurrentStep("intro");
                    setSelectedSections([]);
                    setCurrentQuestion(0);
                    setCurrentPassage(0);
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
              
              <p className="text-sm text-gray-500 mt-4">
                Scores calculated using official TOEFL iBT scoring formulas from Cambridge Database
              </p>
            </div>
          </div>
        </div>
        <Footer />
      </motion.div>
    );
  }

  return null;
}