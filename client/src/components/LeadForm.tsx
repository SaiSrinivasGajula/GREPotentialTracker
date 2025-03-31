import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { leadFormSchema, type LeadFormData } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2, ArrowRight, Mail, Phone, BookOpen, Globe } from "lucide-react";

interface LeadFormProps {
  userAnswers: Record<string, string>;
  scores: {
    quantitative: number;
    verbal: number;
    total: number;
  };
  onSubmitSuccess: () => void;
}

export default function LeadForm({ userAnswers, scores, onSubmitSuccess }: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      education: "",
      targetCountries: [],
      answers: userAnswers,
      quantScore: scores.quantitative,
      verbalScore: scores.verbal,
      totalScore: scores.total,
      consent: false, // Will be validated through the form
    },
  });
  
  async function onSubmit(data: LeadFormData) {
    setIsSubmitting(true);
    try {
      const response = await apiRequest("POST", "/api/leads", data);
      
      // Check if response has the emailSent property
      if (response && typeof response === 'object' && 'emailSent' in response && response.emailSent) {
        toast({
          title: "Form submitted successfully",
          description: "We've sent your GRE score to your email",
        });
      } else {
        toast({
          title: "Form submitted successfully",
          description: "Your information has been saved. Our team will contact you soon with your results.",
        });
      }
      
      onSubmitSuccess();
    } catch (error) {
      toast({
        title: "Submission failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50 transition-all duration-500">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
              Almost There! <span className="text-primary">Get Your GRE Score</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Complete your profile to receive your detailed score report and personalized study abroad guidance
            </p>
          </div>
          
          <div className="bg-white rounded-xl shadow-xl p-8 md:p-10 border border-gray-100">
            <div className="flex flex-col md:flex-row gap-8 mb-8">
              <div className="md:w-1/2">
                <div className="bg-primary/5 p-6 rounded-lg mb-6">
                  <h3 className="text-xl font-semibold mb-3 flex items-center text-gray-800">
                    <CheckCircle2 className="w-5 h-5 mr-2 text-primary" /> Your Assessment Results
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Quantitative Reasoning:</span>
                      <span className="font-semibold text-gray-800">{scores.quantitative}/170</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Verbal Reasoning:</span>
                      <span className="font-semibold text-gray-800">{scores.verbal}/170</span>
                    </div>
                    <div className="h-px bg-gray-200 my-2"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">Total Score:</span>
                      <span className="font-bold text-lg text-primary">{scores.total}/340</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-6">
                  Complete the form to receive a detailed analysis of your performance and personalized recommendations 
                  for improving your score. Our expert advisors will also contact you to discuss your study abroad options.
                </p>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
                  <p className="text-sm text-yellow-800">
                    <strong>Privacy Notice:</strong> Your information is secure and will only be used to provide you with 
                    GRE preparation and study abroad guidance. See our privacy policy for details.
                  </p>
                </div>
              </div>
              
              <div className="md:w-1/2">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700">Full Name</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input 
                                placeholder="John Doe" 
                                className="pl-10 py-6 rounded-lg border-gray-200 focus:border-primary" 
                                {...field} 
                              />
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-gray-400"><CheckCircle2 className="h-5 w-5" /></span>
                              </div>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700">Email Address</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input 
                                placeholder="you@example.com" 
                                className="pl-10 py-6 rounded-lg border-gray-200 focus:border-primary" 
                                {...field} 
                              />
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-gray-400"><Mail className="h-5 w-5" /></span>
                              </div>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700">Phone Number</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input 
                                placeholder="+1 (555) 123-4567" 
                                className="pl-10 py-6 rounded-lg border-gray-200 focus:border-primary" 
                                {...field} 
                              />
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-gray-400"><Phone className="h-5 w-5" /></span>
                              </div>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="education"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">Education Level</FormLabel>
                            <Select 
                              onValueChange={field.onChange} 
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <div className="relative">
                                  <SelectTrigger className="pl-10 py-6 rounded-lg border-gray-200 focus:border-primary">
                                    <SelectValue placeholder="Select level" />
                                  </SelectTrigger>
                                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <span className="text-gray-400"><BookOpen className="h-5 w-5" /></span>
                                  </div>
                                </div>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="high_school">High School</SelectItem>
                                <SelectItem value="bachelors">Bachelor's Degree</SelectItem>
                                <SelectItem value="masters">Master's Degree</SelectItem>
                                <SelectItem value="phd">PhD</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="targetCountries"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700">
                              <div className="flex items-center">
                                <Globe className="w-5 h-5 mr-2 text-gray-400" />
                                <span>Target Countries</span>
                              </div>
                            </FormLabel>
                            <div className="grid grid-cols-2 gap-2 border border-gray-200 rounded-lg p-3">
                              {[
                                { id: "usa", label: "USA" },
                                { id: "uk", label: "UK" },
                                { id: "canada", label: "Canada" },
                                { id: "australia", label: "Australia" },
                                { id: "germany", label: "Germany" },
                                { id: "other", label: "Other" },
                              ].map((country) => (
                                <div key={country.id} className="flex items-center space-x-2">
                                  <Checkbox 
                                    id={country.id}
                                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                    checked={(field.value || []).includes(country.id)}
                                    onCheckedChange={(checked) => {
                                      const currentValue = field.value || [];
                                      if (checked) {
                                        field.onChange([...currentValue, country.id]);
                                      } else {
                                        field.onChange(
                                          currentValue.filter((value) => value !== country.id)
                                        );
                                      }
                                    }}
                                  />
                                  <label 
                                    htmlFor={country.id}
                                    className="text-sm font-medium text-gray-700 cursor-pointer"
                                  >
                                    {country.label}
                                  </label>
                                </div>
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="consent"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 py-4">
                          <FormControl>
                            <Checkbox
                              className="data-[state=checked]:bg-primary data-[state=checked]:border-primary mt-1"
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-sm text-gray-700">
                              I consent to Foreign Jaoo collecting and processing my data to provide me with GRE score estimates and study abroad information. I understand I can unsubscribe at any time.
                            </FormLabel>
                            <FormMessage />
                          </div>
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-6 px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg text-lg flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        "Submitting..."
                      ) : (
                        <>Get My Detailed Score Report <ArrowRight className="w-5 h-5" /></>
                      )}
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
