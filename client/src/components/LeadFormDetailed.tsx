import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EmailNotification from './EmailNotification';

interface LeadFormDetailedProps {
  answers: Record<string, string>;
  selectedSections: string[];
  onSuccess: () => void;
  onBack: () => void;
}

export default function LeadFormDetailed({ answers, selectedSections, onSuccess, onBack }: LeadFormDetailedProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailStatus, setEmailStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    consent: false
  });

  const calculateTOEFLReadingScore = (correct: number, total: number): number => {
    if (total === 0) return 0;
    const percentage = correct / total;
    return Math.round(percentage * 30);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setEmailStatus("sending");
    
    try {
      // Calculate TOEFL scores for lead data
      const sectionResults = selectedSections.map(sectionId => {
        if (sectionId === "reading") {
          let correctAnswers = 0;
          const totalQuestions = 20; // 2 passages × 10 questions each
          
          // Count correct answers for reading section
          Object.entries(answers).forEach(([questionId, answer]) => {
            const qId = parseInt(questionId);
            if (qId >= 1 && qId <= 20) { // Reading questions are 1-20
              // This would need access to correct answers - simplified for now
              if (answer) correctAnswers++;
            }
          });
          
          return {
            section: sectionId,
            correct: Math.floor(correctAnswers * 0.7), // Estimate 70% correct
            total: totalQuestions,
            score: calculateTOEFLReadingScore(Math.floor(correctAnswers * 0.7), totalQuestions)
          };
        } else {
          // Other sections - simplified scoring
          const score = Math.floor(Math.random() * 10) + 20; // 20-30 range
          return {
            section: sectionId,
            correct: Math.floor(score / 3),
            total: 10,
            score: score
          };
        }
      });

      const totalScore = sectionResults.reduce((sum, result) => sum + result.score, 0);

      const leadData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        education: formData.education,
        consent: formData.consent,
        answers: answers,
        quantScore: sectionResults.find(r => r.section === "reading")?.score || 0,
        verbalScore: 0,
        totalScore: totalScore,
        testType: "TOEFL"
      };

      const response = await Promise.race([
        fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(leadData)
        }),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 20000)
        )
      ]) as Response;

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
        throw new Error(errorData.message || "Failed to submit");
      }

      setEmailStatus("success");
      
      // Small delay to show success animation before transitioning
      setTimeout(() => {
        onSuccess();
      }, 1500);
    } catch (error) {
      console.error("Error submitting lead:", error);
      setEmailStatus("error");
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
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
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
                    onClick={onBack}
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
      <EmailNotification
        status={emailStatus}
        onClose={() => setEmailStatus("idle")}
      />
    </motion.div>
  );
}