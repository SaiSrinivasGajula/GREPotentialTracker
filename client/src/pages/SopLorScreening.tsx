import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, Download, Sparkles, Target, TrendingUp, AlertCircle, CheckCircle, Eye, Lightbulb, Star, Award, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface DocumentAnalysis {
  type: "sop" | "lor";
  filename: string;
  overallScore: number;
  strengths: string[];
  improvements: string[];
  detailedFeedback: {
    structure: { score: number; feedback: string };
    content: { score: number; feedback: string };
    language: { score: number; feedback: string };
    impact: { score: number; feedback: string };
  };
  suggestedRevisions: Array<{
    section: string;
    original: string;
    improved: string;
    reasoning: string;
  }>;
}

const analysisCategories = [
  {
    key: "structure",
    name: "Structure & Flow",
    icon: Target,
    description: "Organization, transitions, and logical progression"
  },
  {
    key: "content", 
    name: "Content Quality",
    icon: Star,
    description: "Relevance, depth, and compelling narrative"
  },
  {
    key: "language",
    name: "Language & Style", 
    icon: Sparkles,
    description: "Grammar, vocabulary, and writing sophistication"
  },
  {
    key: "impact",
    name: "Impact & Persuasion",
    icon: TrendingUp,
    description: "Emotional appeal and memorable messaging"
  }
];

const mockAnalysisResults: Record<string, DocumentAnalysis> = {
  sop: {
    type: "sop",
    filename: "Statement_of_Purpose.pdf",
    overallScore: 78,
    strengths: [
      "Clear academic progression and research interests",
      "Specific examples of projects and achievements",
      "Strong connection between past experiences and future goals"
    ],
    improvements: [
      "Opening paragraph lacks emotional hook",
      "Missing quantifiable achievements",
      "Conclusion could be more forward-looking"
    ],
    detailedFeedback: {
      structure: {
        score: 82,
        feedback: "Well-organized with clear sections, but transitions between paragraphs could be smoother. Consider using more varied sentence structures."
      },
      content: {
        score: 75,
        feedback: "Good coverage of academic background, but needs more specific examples of leadership and impact. Add measurable outcomes to strengthen credibility."
      },
      language: {
        score: 80,
        feedback: "Professional tone with mostly error-free grammar. Vocabulary is appropriate but could be more sophisticated in places."
      },
      impact: {
        score: 74,
        feedback: "Conveys passion adequately but lacks emotional resonance. The personal story needs to be more compelling and memorable."
      }
    },
    suggestedRevisions: [
      {
        section: "Opening Paragraph",
        original: "I am writing to express my interest in pursuing a Master's degree in Computer Science at your esteemed university.",
        improved: "The moment I debugged my first recursive algorithm at 2 AM, feeling the rush of solving a puzzle that had stumped me for hours, I knew that computer science wasn't just my major—it was my calling.",
        reasoning: "Creates an immediate emotional connection and shows genuine passion rather than using generic opening language."
      },
      {
        section: "Academic Achievement",
        original: "I performed well in my undergraduate studies and completed several projects.",
        improved: "Graduating summa cum laude with a 3.9 GPA, I led a team of 5 students to develop an AI-powered recommendation system that increased user engagement by 34% for a local startup.",
        reasoning: "Adds specific metrics and demonstrates leadership skills with quantifiable impact."
      }
    ]
  },
  lor: {
    type: "lor",
    filename: "Letter_of_Recommendation.pdf", 
    overallScore: 85,
    strengths: [
      "Strong endorsement from credible recommender",
      "Specific examples of student's capabilities",
      "Professional tone and structure"
    ],
    improvements: [
      "Could include more comparative statements",
      "Missing discussion of growth potential",
      "Lacks international perspective"
    ],
    detailedFeedback: {
      structure: {
        score: 88,
        feedback: "Excellent organization with clear introduction of relationship and qualifications. Logical flow from specific examples to broader capabilities."
      },
      content: {
        score: 83,
        feedback: "Rich in specific examples and achievements. Would benefit from more context about the student's rank among peers."
      },
      language: {
        score: 86,
        feedback: "Professional and confident tone. Language is appropriate for academic context with strong vocabulary choices."
      },
      impact: {
        score: 82,
        feedback: "Strong endorsement that feels genuine. Could be enhanced with predictions about future success and specific program fit."
      }
    },
    suggestedRevisions: [
      {
        section: "Comparative Assessment",
        original: "Sarah is one of my better students.",
        improved: "In my 15 years of teaching, Sarah ranks in the top 5% of students I have encountered, demonstrating intellectual curiosity that rivals graduate-level researchers.",
        reasoning: "Provides concrete ranking and adds credibility through the professor's extensive experience."
      }
    ]
  }
};

export default function SopLorScreening() {
  const [currentStep, setCurrentStep] = useState<"upload" | "analysis" | "results">("upload");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [analysisResults, setAnalysisResults] = useState<DocumentAnalysis[]>([]);
  const [selectedDocument, setSelectedDocument] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  }, []);

  const startAnalysis = async () => {
    setIsAnalyzing(true);
    setCurrentStep("analysis");
    
    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const results = uploadedFiles.map(file => {
      const fileType = file.name.toLowerCase().includes('sop') || file.name.toLowerCase().includes('statement') ? 'sop' : 'lor';
      return {
        ...mockAnalysisResults[fileType],
        filename: file.name
      };
    });
    
    setAnalysisResults(results);
    setSelectedDocument(results[0]?.filename || "");
    setIsAnalyzing(false);
    setCurrentStep("results");
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-50";
    if (score >= 70) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return "from-green-500 to-emerald-500";
    if (score >= 70) return "from-yellow-500 to-orange-500";
    return "from-red-500 to-pink-500";
  };

  const UploadSection = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50"
    >
      <Header />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered Document Analysis
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              SOP & LoR
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                Screening Tool
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Get expert-level feedback on your Statement of Purpose and Letters of Recommendation. 
              Our AI analyzes structure, content, and impact to help you craft compelling documents.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid md:grid-cols-3 gap-8 mb-12"
          >
            {[
              { icon: Upload, title: "Upload Documents", desc: "SOP, LoR, or Personal Statements" },
              { icon: Sparkles, title: "AI Analysis", desc: "Advanced screening & feedback" },
              { icon: TrendingUp, title: "Improve & Excel", desc: "Actionable recommendations" }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card className="border-0 shadow-xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-center py-8">
                <CardTitle className="font-display text-2xl font-bold">Upload Your Documents</CardTitle>
                <p className="text-purple-100 mt-2">Supported formats: PDF, DOC, DOCX (Max 10MB each)</p>
              </CardHeader>
              
              <CardContent className="p-8">
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-purple-400 hover:bg-purple-50 transition-all duration-300 cursor-pointer relative overflow-hidden group">
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  
                  <motion.div
                    className="group-hover:scale-110 transition-transform duration-300"
                  >
                    <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4 group-hover:text-purple-500" />
                  </motion.div>
                  
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    Drop files here or click to browse
                  </h3>
                  <p className="text-gray-500">
                    Upload your Statement of Purpose and Letters of Recommendation
                  </p>
                </div>

                {uploadedFiles.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-8 space-y-4"
                  >
                    <h4 className="font-semibold text-gray-700">Uploaded Files:</h4>
                    {uploadedFiles.map((file, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="w-6 h-6 text-blue-500" />
                          <div>
                            <p className="font-medium text-gray-700">{file.name}</p>
                            <p className="text-sm text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                          Ready
                        </Badge>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {uploadedFiles.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 text-center"
                  >
                    <Button
                      onClick={startAnalysis}
                      size="lg"
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Start AI Analysis
                    </Button>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
      <Footer />
    </motion.div>
  );

  const AnalysisSection = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center"
    >
      <div className="text-center max-w-2xl mx-auto px-4">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotate: { duration: 2, repeat: Infinity, ease: "linear" },
            scale: { duration: 1, repeat: Infinity, ease: "easeInOut" }
          }}
          className="w-24 h-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <Sparkles className="w-12 h-12 text-white" />
        </motion.div>
        
        <h2 className="font-display text-3xl font-bold text-gray-900 mb-4">
          Analyzing Your Documents
        </h2>
        
        <p className="text-gray-600 text-lg mb-8">
          Our AI is examining structure, content quality, language sophistication, and overall impact...
        </p>
        
        <div className="space-y-4">
          {["Parsing document structure", "Analyzing content quality", "Evaluating language style", "Generating improvement suggestions"].map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.5 }}
              className="flex items-center justify-center gap-3 text-gray-600"
            >
              <CheckCircle className="w-5 h-5 text-green-500" />
              {step}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const ResultsSection = () => {
    const selectedResult = analysisResults.find(r => r.filename === selectedDocument);
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50"
      >
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <CheckCircle className="w-4 h-4" />
                Analysis Complete
              </div>
              
              <h1 className="font-display text-4xl font-bold text-gray-900 mb-4">
                Your Document Analysis
              </h1>
              
              <p className="text-xl text-gray-600">
                Comprehensive feedback to elevate your application documents
              </p>
            </motion.div>

            {analysisResults.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <Tabs value={selectedDocument} onValueChange={setSelectedDocument}>
                  <TabsList className="grid w-full grid-cols-2 bg-white border shadow-sm">
                    {analysisResults.map((result) => (
                      <TabsTrigger
                        key={result.filename}
                        value={result.filename}
                        className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-700"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        {result.type.toUpperCase()}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </motion.div>
            )}

            {selectedResult && (
              <motion.div
                key={selectedResult.filename}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                {/* Overall Score Card */}
                <Card className="border-0 shadow-xl overflow-hidden">
                  <CardHeader className={`bg-gradient-to-r ${getScoreGradient(selectedResult.overallScore)} text-white text-center py-8`}>
                    <div className="flex items-center justify-center gap-4">
                      <div className="text-6xl font-bold">{selectedResult.overallScore}</div>
                      <div className="text-left">
                        <div className="text-xl font-semibold">Overall Score</div>
                        <div className="text-purple-100">Out of 100</div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-green-600 mb-4 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5" />
                          Key Strengths
                        </h3>
                        <ul className="space-y-2">
                          {selectedResult.strengths.map((strength, index) => (
                            <li key={index} className="flex items-start gap-2 text-gray-700">
                              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                              {strength}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="font-display text-xl font-semibold text-orange-600 mb-4 flex items-center gap-2">
                          <Target className="w-5 h-5" />
                          Improvement Areas
                        </h3>
                        <ul className="space-y-2">
                          {selectedResult.improvements.map((improvement, index) => (
                            <li key={index} className="flex items-start gap-2 text-gray-700">
                              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                              {improvement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Detailed Analysis */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {analysisCategories.map((category, index) => {
                    const categoryData = selectedResult.detailedFeedback[category.key as keyof typeof selectedResult.detailedFeedback];
                    
                    return (
                      <motion.div
                        key={category.key}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                      >
                        <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                          <CardHeader className="text-center pb-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                              <category.icon className="w-6 h-6 text-white" />
                            </div>
                            <CardTitle className="font-display text-lg font-semibold">{category.name}</CardTitle>
                            <p className="text-sm text-gray-600">{category.description}</p>
                          </CardHeader>
                          
                          <CardContent className="text-center">
                            <div className={`text-3xl font-bold mb-2 ${getScoreColor(categoryData.score)}`}>
                              {categoryData.score}
                            </div>
                            <Progress value={categoryData.score} className="h-2 mb-4" />
                            <p className="text-sm text-gray-600 text-left leading-relaxed">
                              {categoryData.feedback}
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Suggested Revisions */}
                <Card className="border-0 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-yellow-50 to-orange-50 border-b">
                    <CardTitle className="font-display text-2xl font-bold text-gray-900 flex items-center gap-3">
                      <Lightbulb className="w-8 h-8 text-yellow-500" />
                      Genius Suggestions
                    </CardTitle>
                    <p className="text-gray-600 mt-2">AI-powered improvements to make your document stand out</p>
                  </CardHeader>
                  
                  <CardContent className="p-8">
                    <div className="space-y-8">
                      {selectedResult.suggestedRevisions.map((revision, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 + index * 0.2 }}
                          className="border rounded-xl p-6 bg-gradient-to-r from-blue-50 to-purple-50"
                        >
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                              {index + 1}
                            </div>
                            <h4 className="font-display text-xl font-semibold text-gray-900">{revision.section}</h4>
                          </div>
                          
                          <div className="grid lg:grid-cols-2 gap-6">
                            <div>
                              <h5 className="font-semibold text-red-600 mb-3 flex items-center gap-2">
                                <AlertCircle className="w-4 h-4" />
                                Current Version
                              </h5>
                              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                <p className="text-gray-700 italic">{revision.original}</p>
                              </div>
                            </div>
                            
                            <div>
                              <h5 className="font-semibold text-green-600 mb-3 flex items-center gap-2">
                                <Star className="w-4 h-4" />
                                Improved Version
                              </h5>
                              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                                <p className="text-gray-700 font-medium">{revision.improved}</p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-6 bg-white rounded-lg p-4 border">
                            <h6 className="font-semibold text-blue-600 mb-2 flex items-center gap-2">
                              <Lightbulb className="w-4 h-4" />
                              Why This Works Better
                            </h6>
                            <p className="text-gray-700">{revision.reasoning}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="text-center space-y-6"
                >
                  <div className="flex flex-wrap gap-4 justify-center">
                    <Button
                      variant="outline"
                      className="flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download Full Report
                    </Button>
                    
                    <Button
                      variant="outline"
                      onClick={() => {
                        setCurrentStep("upload");
                        setUploadedFiles([]);
                        setAnalysisResults([]);
                        setSelectedDocument("");
                      }}
                      className="flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Analyze More Documents
                    </Button>
                    
                    <Button
                      onClick={() => window.location.href = '/'}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white flex items-center gap-2"
                    >
                      <Award className="w-4 h-4" />
                      Explore More Tools
                    </Button>
                  </div>
                  
                  <Alert className="max-w-2xl mx-auto bg-blue-50 border-blue-200">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <AlertDescription className="text-blue-800">
                      <strong>Pro Tip:</strong> Use these suggestions as a starting point. The best documents combine AI insights with your unique voice and experiences.
                    </AlertDescription>
                  </Alert>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
        <Footer />
      </motion.div>
    );
  };

  return (
    <AnimatePresence mode="wait">
      {currentStep === "upload" && <UploadSection />}
      {currentStep === "analysis" && <AnalysisSection />}
      {currentStep === "results" && <ResultsSection />}
    </AnimatePresence>
  );
}