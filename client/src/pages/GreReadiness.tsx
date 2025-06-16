import { useState } from "react";
import Header from "@/components/Header";
import IntroSection from "@/components/IntroSection";
import AssessmentSection from "@/components/AssessmentSection";
import LeadForm from "@/components/LeadForm";
import ResultsSection from "@/components/ResultsSection";
import Footer from "@/components/Footer";
import { SectionType } from "@/lib/utils";

export default function GreReadiness() {
  const [currentSection, setCurrentSection] = useState<SectionType>("intro");
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [scores, setScores] = useState({
    quantitative: 0,
    verbal: 0,
    total: 0
  });
  
  const handleSectionChange = (section: SectionType) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCurrentSection(section);
  };
  
  const handleAnswersComplete = (answers: Record<string, string>, calculatedScores: { quantitative: number, verbal: number, total: number }) => {
    setUserAnswers(answers);
    setScores(calculatedScores);
    handleSectionChange("leadForm");
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-dark overflow-x-hidden">
      <Header />
      
      <main className="flex-grow mx-auto w-full max-w-screen-xl">
        {currentSection === "intro" && (
          <IntroSection onStartAssessment={() => handleSectionChange("assessment")} />
        )}
        
        {currentSection === "assessment" && (
          <AssessmentSection 
            onComplete={handleAnswersComplete}
          />
        )}
        
        {currentSection === "leadForm" && (
          <LeadForm 
            userAnswers={userAnswers}
            scores={scores}
            onSubmitSuccess={() => handleSectionChange("results")}
          />
        )}
        
        {currentSection === "results" && (
          <ResultsSection />
        )}
      </main>
      
      <Footer />
    </div>
  );
}