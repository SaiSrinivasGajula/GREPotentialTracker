import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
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
    <section className="py-12 bg-white transition-all duration-500">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Almost There! Get Your GRE Score
            </h2>
            <p className="text-gray-600">
              Fill out the form below to receive your estimated GRE score and personalized study abroad guidance.
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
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
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="you@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input placeholder="+1 (555) 123-4567" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="education"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Education Level</FormLabel>
                      <Select 
                        onValueChange={field.onChange} 
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your education level" />
                          </SelectTrigger>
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
                      <FormLabel>Target Countries for Study</FormLabel>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {[
                          { id: "usa", label: "United States" },
                          { id: "uk", label: "United Kingdom" },
                          { id: "canada", label: "Canada" },
                          { id: "australia", label: "Australia" },
                          { id: "germany", label: "Germany" },
                          { id: "other", label: "Other" },
                        ].map((country) => (
                          <div key={country.id} className="flex items-center space-x-2">
                            <Checkbox 
                              id={country.id}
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
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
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
                
                <FormField
                  control={form.control}
                  name="consent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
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
                  className="w-full bg-primary hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-md transition duration-300 ease-in-out"
                >
                  {isSubmitting ? "Submitting..." : "Get My Score"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
