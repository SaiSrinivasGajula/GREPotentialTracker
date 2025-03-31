import { Button } from "@/components/ui/button";

interface IntroSectionProps {
  onStartAssessment: () => void;
}

export default function IntroSection({ onStartAssessment }: IntroSectionProps) {
  return (
    <section className="py-12 md:py-20 transition-all duration-500 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-700">
              Predict Your GRE Score in 5 Minutes
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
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
            
            <p className="text-sm font-semibold text-primary">
              Helping 500+ students achieve their study abroad dreams
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
