import { useState } from "react";
import Header from "@/components/Header";
import IntroSection from "@/components/IntroSection";
import AssessmentSection from "@/components/AssessmentSection";
import LeadForm from "@/components/LeadForm";
import ResultsSection from "@/components/ResultsSection";
import Footer from "@/components/Footer";
import { SectionType } from "@/lib/utils";

export default function Home() {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-x-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <Header />
      
      <main className="relative">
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
