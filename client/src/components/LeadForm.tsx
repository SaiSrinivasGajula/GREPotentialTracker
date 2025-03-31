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
import { motion } from "framer-motion";
import fjMascotPath from "@assets/fj_mascot.png";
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
    <section className="py-12 md:py-16 bg-gradient-to-b from-white to-gray-50 transition-all duration-500">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 tracking-tight font-styrene">
              <span className="text-primary">Congratulations!</span> Your Score Is Ready
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-styrene">
              Complete your profile to receive your detailed GRE score report by email
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 border border-gray-100">
            {/* Message banner at the top */}
            <div className="bg-primary/10 p-5 rounded-xl mb-8 flex items-start gap-3 border border-primary/20">
              <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" /> 
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Assessment Completed Successfully!</h3>
                <p className="text-gray-700 font-medium">
                  Get your GRE score instantly! Just fill out the form and we'll email your results plus custom study tips.
                </p>
              </div>
            </div>
            
            {/* Main content area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Left side - Form */}
              <div className="order-2 lg:order-1">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-700 font-medium">Full Name</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input 
                                placeholder="John Doe" 
                                className="pl-10 py-5 rounded-lg border-gray-200 focus:border-primary shadow-sm" 
                                {...field} 
                              />
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-primary/70"><CheckCircle2 className="h-5 w-5" /></span>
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
                          <FormLabel className="text-gray-700 font-medium">Email Address</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input 
                                placeholder="you@example.com" 
                                className="pl-10 py-5 rounded-lg border-gray-200 focus:border-primary shadow-sm" 
                                {...field} 
                              />
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-primary/70"><Mail className="h-5 w-5" /></span>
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
                          <FormLabel className="text-gray-700 font-medium">Phone Number</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input 
                                placeholder="+1 (555) 123-4567" 
                                className="pl-10 py-5 rounded-lg border-gray-200 focus:border-primary shadow-sm" 
                                {...field} 
                              />
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span className="text-primary/70"><Phone className="h-5 w-5" /></span>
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
                            <FormLabel className="text-gray-700 font-medium">Education Level</FormLabel>
                            <Select 
                              onValueChange={field.onChange} 
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <div className="relative">
                                  <SelectTrigger className="pl-10 py-5 rounded-lg border-gray-200 focus:border-primary shadow-sm">
                                    <SelectValue placeholder="Select level" />
                                  </SelectTrigger>
                                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <span className="text-primary/70"><BookOpen className="h-5 w-5" /></span>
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
                            <FormLabel className="text-gray-700 font-medium">Target Countries</FormLabel>
                            <div className="grid grid-cols-2 gap-2 border border-gray-200 rounded-lg p-3 shadow-sm">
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
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 py-4 mt-2">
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
                      className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-5 px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg text-lg flex items-center justify-center gap-2 mt-2"
                    >
                      {isSubmitting ? (
                        "Submitting..."
                      ) : (
                        <>Get My Score Report <ArrowRight className="w-5 h-5" /></>
                      )}
                    </Button>
                  </form>
                </Form>
              </div>
              
              {/* Right side - Info card */}
              <div className="order-1 lg:order-2 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-center">
                <div className="flex flex-col items-center mb-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative mb-6"
                  >
                    <img 
                      src={fjMascotPath} 
                      alt="Foreign Jaoo Mascot" 
                      className="w-32 h-32 object-contain" 
                    />
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                      className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full"
                    >
                      GRE Pro!
                    </motion.div>
                  </motion.div>
                  
                  <h3 className="text-2xl font-semibold mb-4 text-gray-800 font-styrene text-center">Ready to Unlock Your GRE Score</h3>
                  <p className="text-gray-600 mb-6 font-styrene text-center">
                    You've completed our assessment, and we're excited to provide you with:
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="bg-primary/20 rounded-full p-1 mt-0.5">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <span className="font-medium text-gray-800">Detailed GRE Score Analysis</span>
                        <p className="text-sm text-gray-600">Your predicted performance on both verbal and quantitative sections</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-primary/20 rounded-full p-1 mt-0.5">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <span className="font-medium text-gray-800">Personalized Study Tips</span>
                        <p className="text-sm text-gray-600">Custom recommendations based on your assessment results</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-primary/20 rounded-full p-1 mt-0.5">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <span className="font-medium text-gray-800">Instant Email Delivery</span>
                        <p className="text-sm text-gray-600">Your results delivered securely to your inbox</p>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="mt-auto text-center">
                  <p className="text-sm text-gray-500 italic">
                    Your score results will be sent exclusively to your email address for your privacy
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
