import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, User, GraduationCap, MapPin, Phone, Mail, Video, CheckCircle, Star, Award, ArrowRight, CalendarDays, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const interviewTypes = [
  {
    id: "f1_student",
    name: "F-1 Student Visa",
    duration: "45-60 minutes",
    description: "Comprehensive student visa interview preparation",
    icon: GraduationCap,
    color: "from-blue-500 to-blue-600",
    features: ["University questions", "Financial proof review", "Study plan discussion", "Post-graduation plans"]
  },
  {
    id: "tourist",
    name: "Tourist/B-2 Visa", 
    duration: "30-45 minutes",
    description: "Tourism and visit visa interview practice",
    icon: Globe,
    color: "from-green-500 to-green-600",
    features: ["Travel purpose", "Ties to home country", "Financial capacity", "Return intent"]
  },
  {
    id: "work",
    name: "Work Visa (H-1B/L-1)",
    duration: "60-75 minutes", 
    description: "Professional work visa interview coaching",
    icon: Users,
    color: "from-purple-500 to-purple-600",
    features: ["Job role questions", "Company background", "Qualifications review", "Immigration history"]
  }
];

const availableSlots = [
  { date: "2025-06-18", time: "09:00", expert: "Sarah Chen", available: true },
  { date: "2025-06-18", time: "11:00", expert: "Michael Rodriguez", available: true },
  { date: "2025-06-18", time: "14:00", expert: "Sarah Chen", available: false },
  { date: "2025-06-18", time: "16:00", expert: "Dr. Priya Sharma", available: true },
  { date: "2025-06-19", time: "10:00", expert: "Michael Rodriguez", available: true },
  { date: "2025-06-19", time: "13:00", expert: "Dr. Priya Sharma", available: true },
  { date: "2025-06-20", time: "09:00", expert: "Sarah Chen", available: true },
  { date: "2025-06-20", time: "15:00", expert: "Michael Rodriguez", available: true }
];

const experts = [
  {
    id: "sarah_chen",
    name: "Sarah Chen",
    title: "Former Visa Officer",
    experience: "8+ years",
    specialties: ["F-1 Student Visas", "Interview Psychology"],
    rating: 4.9,
    reviews: 156,
    avatar: "SC",
    bio: "Former U.S. consular officer with extensive experience in student visa adjudications. Specialized in helping international students prepare for successful visa interviews."
  },
  {
    id: "michael_rodriguez", 
    name: "Michael Rodriguez",
    title: "Immigration Attorney",
    experience: "12+ years",
    specialties: ["Work Visas", "Complex Cases"],
    rating: 4.8,
    reviews: 203,
    avatar: "MR",
    bio: "Licensed immigration attorney with over a decade of experience. Expert in employment-based visas and challenging immigration cases."
  },
  {
    id: "priya_sharma",
    name: "Dr. Priya Sharma", 
    title: "Education Consultant",
    experience: "10+ years",
    specialties: ["Academic Planning", "Document Review"],
    rating: 4.9,
    reviews: 189,
    avatar: "PS",
    bio: "PhD in International Education with extensive experience guiding students through visa processes. Specializes in academic pathway planning."
  }
];

const bookingSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  nationality: z.string().min(2, "Please select your nationality"),
  visaType: z.string().min(1, "Please select visa type"),
  selectedSlot: z.string().min(1, "Please select a time slot"),
  universityName: z.string().optional(),
  program: z.string().optional(),
  previousRejections: z.string().optional(),
  specificConcerns: z.string().optional(),
  communicationPreference: z.string().min(1, "Please select communication preference")
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function MockVisaInterview() {
  const [currentStep, setCurrentStep] = useState<"intro" | "booking" | "confirmation">("intro");
  const [selectedVisaType, setSelectedVisaType] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [selectedExpert, setSelectedExpert] = useState<string>("");

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      nationality: "",
      visaType: "",
      selectedSlot: "",
      universityName: "",
      program: "",
      previousRejections: "",
      specificConcerns: "",
      communicationPreference: ""
    }
  });

  const onSubmit = async (data: BookingFormData) => {
    // In production, this would submit to the API
    console.log("Booking data:", data);
    setCurrentStep("confirmation");
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const IntroSection = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50"
    >
      <Header />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Video className="w-4 h-4" />
              Expert-Led Mock Interviews
            </div>
            
            <h1 className="font-display text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Mock Visa
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                Interview
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Practice with former visa officers and immigration experts. Build confidence, 
              refine your answers, and increase your visa approval chances.
            </p>
          </motion.div>

          {/* Expert Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="font-display text-3xl font-bold text-center text-gray-900 mb-12">
              Learn from the Best
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {experts.map((expert, index) => (
                <motion.div
                  key={expert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                    <CardHeader className="text-center pb-4">
                      <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                        {expert.avatar}
                      </div>
                      
                      <CardTitle className="font-display text-xl font-semibold">{expert.name}</CardTitle>
                      <p className="text-indigo-600 font-medium">{expert.title}</p>
                      
                      <div className="flex items-center justify-center gap-4 mt-3">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="font-semibold">{expert.rating}</span>
                        </div>
                        <div className="text-gray-500 text-sm">
                          {expert.reviews} reviews
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="text-center space-y-4">
                      <Badge variant="secondary" className="bg-indigo-100 text-indigo-800">
                        {expert.experience}
                      </Badge>
                      
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {expert.bio}
                      </p>
                      
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-700">Specialties:</p>
                        <div className="flex flex-wrap gap-2 justify-center">
                          {expert.specialties.map((specialty, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Interview Types */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mb-16"
          >
            <h2 className="font-display text-3xl font-bold text-center text-gray-900 mb-12">
              Choose Your Interview Type
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {interviewTypes.map((type, index) => (
                <motion.div
                  key={type.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer">
                    <CardHeader className="text-center pb-4">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${type.color} mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <type.icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="font-display text-xl font-semibold">{type.name}</CardTitle>
                      <Badge variant="secondary" className="bg-gray-100">
                        {type.duration}
                      </Badge>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-gray-600 text-center">{type.description}</p>
                      
                      <div className="space-y-2">
                        <p className="font-semibold text-gray-700 text-sm">What we'll cover:</p>
                        <ul className="space-y-1">
                          {type.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="text-center"
          >
            <Button
              onClick={() => setCurrentStep("booking")}
              size="lg"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Schedule Your Interview
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
            <p className="text-gray-500 mt-4 text-sm">
              Available 7 days a week • Flexible scheduling • Expert feedback
            </p>
          </motion.div>
        </div>
      </div>
      <Footer />
    </motion.div>
  );

  const BookingSection = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50"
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
              Schedule Your Mock Interview
            </h1>
            <p className="text-xl text-gray-600">
              Fill out the details below to book your personalized visa interview practice session
            </p>
          </motion.div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="border-0 shadow-lg">
                  <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
                    <CardTitle className="font-display text-xl font-semibold flex items-center gap-2">
                      <User className="w-5 h-5" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="p-6 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your first name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your last name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your.email@example.com" {...field} />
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
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+1 (555) 123-4567" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="nationality"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nationality</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select your nationality" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="india">India</SelectItem>
                              <SelectItem value="china">China</SelectItem>
                              <SelectItem value="brazil">Brazil</SelectItem>
                              <SelectItem value="nigeria">Nigeria</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="border-0 shadow-lg">
                  <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
                    <CardTitle className="font-display text-xl font-semibold flex items-center gap-2">
                      <GraduationCap className="w-5 h-5" />
                      Interview Details
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="p-6 space-y-6">
                    <FormField
                      control={form.control}
                      name="visaType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Visa Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select visa type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="f1_student">F-1 Student Visa</SelectItem>
                              <SelectItem value="tourist">Tourist/B-2 Visa</SelectItem>
                              <SelectItem value="work">Work Visa (H-1B/L-1)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="universityName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>University/Company Name (if applicable)</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="program"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Program/Position (if applicable)</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Computer Science MS" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="specificConcerns"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Specific Concerns or Questions</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about any specific areas you'd like to focus on during the interview..."
                              className="min-h-[100px]"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Card className="border-0 shadow-lg">
                  <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
                    <CardTitle className="font-display text-xl font-semibold flex items-center gap-2">
                      <Calendar className="w-5 h-5" />
                      Schedule & Preferences
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="p-6 space-y-6">
                    <FormField
                      control={form.control}
                      name="selectedSlot"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Available Time Slots</FormLabel>
                          <div className="grid md:grid-cols-2 gap-4">
                            {availableSlots.filter(slot => slot.available).map((slot, index) => (
                              <motion.div
                                key={index}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => field.onChange(`${slot.date}_${slot.time}`)}
                                className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                                  field.value === `${slot.date}_${slot.time}`
                                    ? 'border-indigo-500 bg-indigo-50'
                                    : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                                }`}
                              >
                                <div className="flex justify-between items-start mb-2">
                                  <div className="text-sm font-medium text-gray-900">
                                    {formatDate(slot.date)}
                                  </div>
                                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                    Available
                                  </Badge>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600">
                                  <Clock className="w-4 h-4" />
                                  <span>{slot.time}</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-600 mt-1">
                                  <User className="w-4 h-4" />
                                  <span className="text-sm">{slot.expert}</span>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="communicationPreference"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Communication Preference</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="How would you like to conduct the interview?" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="video">Video Call (Recommended)</SelectItem>
                              <SelectItem value="phone">Phone Call</SelectItem>
                              <SelectItem value="in_person">In-Person (if available)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-center space-y-6"
              >
                <div className="flex gap-4 justify-center">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep("intro")}
                    className="px-6 py-3"
                  >
                    Back
                  </Button>
                  
                  <Button
                    type="submit"
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 font-semibold rounded-lg shadow-lg"
                  >
                    Book Interview Session
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
                
                <p className="text-gray-500 text-sm">
                  You'll receive a confirmation email with interview details and preparation materials
                </p>
              </motion.div>
            </form>
          </Form>
        </div>
      </div>
      <Footer />
    </motion.div>
  );

  const ConfirmationSection = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50"
    >
      <Header />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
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
              Interview Scheduled Successfully!
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Your mock visa interview has been booked. We're excited to help you prepare for success!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
          >
            <Card className="border-0 shadow-lg text-left">
              <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
                <CardTitle className="font-display text-xl flex items-center gap-2">
                  <CalendarDays className="w-5 h-5" />
                  Interview Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">Date & Time</h4>
                    <p className="text-gray-600">Wednesday, June 18, 2025</p>
                    <p className="text-gray-600">9:00 AM - 10:00 AM EST</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">Expert Interviewer</h4>
                    <p className="text-gray-600">Sarah Chen</p>
                    <p className="text-gray-600 text-sm">Former Visa Officer</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Interview Type</h4>
                  <Badge className="bg-blue-100 text-blue-800">F-1 Student Visa</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-left">
              <CardHeader>
                <CardTitle className="font-display text-xl">What Happens Next?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <h4 className="font-medium">Confirmation Email</h4>
                      <p className="text-gray-600 text-sm">You'll receive a detailed confirmation with meeting link and preparation materials.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <h4 className="font-medium">Preparation Resources</h4>
                      <p className="text-gray-600 text-sm">Access our comprehensive preparation guide and common visa interview questions.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <h4 className="font-medium">Mock Interview</h4>
                      <p className="text-gray-600 text-sm">Join the video call at your scheduled time for a realistic interview experience.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0 mt-0.5">
                      4
                    </div>
                    <div>
                      <h4 className="font-medium">Detailed Feedback</h4>
                      <p className="text-gray-600 text-sm">Receive personalized feedback and improvement recommendations after the session.</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                variant="outline"
                onClick={() => {
                  setCurrentStep("intro");
                  form.reset();
                }}
                className="px-6 py-3"
              >
                Schedule Another Interview
              </Button>
              
              <Button
                onClick={() => window.location.href = '/'}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3"
              >
                <Award className="w-4 h-4 mr-2" />
                Explore More Tools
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
      {currentStep === "booking" && <BookingSection />}
      {currentStep === "confirmation" && <ConfirmationSection />}
    </AnimatePresence>
  );
}