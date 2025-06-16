import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { leadFormSchema, type LeadFormData } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Sparkles, Send, Trophy, Target, Rocket, Mail } from "lucide-react";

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
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
  });

  const createLeadMutation = useMutation({
    mutationFn: (data: LeadFormData & { userAnswers: Record<string, string>; scores: any }) =>
      apiRequest("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
      toast({
        title: "🎉 Score Sent Successfully!",
        description: "Check your email for detailed results and study recommendations!",
      });
      reset();
      onSubmitSuccess();
    },
    onError: (error: any) => {
      toast({
        title: "❌ Submission Failed",
        description: error.message || "Please try again or contact support.",
        variant: "destructive",
      });
    },
  });

  async function onSubmit(data: LeadFormData) {
    setIsSubmitting(true);
    try {
      await createLeadMutation.mutateAsync({
        ...data,
        userAnswers,
        scores,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const getScoreLevel = (score: number) => {
    if (score >= 160) return { level: "Excellent", color: "text-emerald-600", bg: "bg-emerald-50", icon: Trophy };
    if (score >= 150) return { level: "Good", color: "text-blue-600", bg: "bg-blue-50", icon: Target };
    return { level: "Needs Work", color: "text-amber-600", bg: "bg-amber-50", icon: Rocket };
  };

  const quantLevel = getScoreLevel(scores.quantitative);
  const verbalLevel = getScoreLevel(scores.verbal);

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16 flex items-center">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          {/* Energetic Header */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-50 to-blue-50 px-8 py-4 rounded-full border border-emerald-200 shadow-lg mb-8"
          >
            <Sparkles className="h-6 w-6 text-emerald-500" />
            <span className="text-lg font-bold text-slate-900">🎉 YOUR GRE SCORE IS READY!</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight"
          >
            Amazing! You scored{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {scores.total}/340
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-slate-600 font-medium max-w-2xl mx-auto"
          >
            Get your personalized study plan + detailed score breakdown sent straight to your inbox! 📧✨
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Score Breakdown */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/50"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Trophy className="h-6 w-6 text-amber-500" />
              Your Score Breakdown 🎯
            </h3>
            
            <div className="space-y-6">
              {/* Quantitative Score */}
              <div className={`p-6 rounded-2xl ${quantLevel.bg} border border-slate-200`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <quantLevel.icon className={`h-5 w-5 ${quantLevel.color}`} />
                    <span className="font-semibold text-slate-800">Quantitative</span>
                  </div>
                  <span className={`text-2xl font-bold ${quantLevel.color}`}>
                    {scores.quantitative}/170
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${quantLevel.color}`}>
                    {quantLevel.level}
                  </span>
                  <span className="text-sm text-slate-600">
                    • Math & Problem Solving
                  </span>
                </div>
              </div>

              {/* Verbal Score */}
              <div className={`p-6 rounded-2xl ${verbalLevel.bg} border border-slate-200`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <verbalLevel.icon className={`h-5 w-5 ${verbalLevel.color}`} />
                    <span className="font-semibold text-slate-800">Verbal</span>
                  </div>
                  <span className={`text-2xl font-bold ${verbalLevel.color}`}>
                    {scores.verbal}/170
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${verbalLevel.color}`}>
                    {verbalLevel.level}
                  </span>
                  <span className="text-sm text-slate-600">
                    • Reading & Writing
                  </span>
                </div>
              </div>

              {/* Total Score */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200">
                <div className="text-center">
                  <div className="text-sm font-medium text-slate-600 mb-1">Total GRE Score</div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">{scores.total}/340</div>
                  <div className="text-sm text-slate-600">
                    🚀 Ready to unlock top universities worldwide!
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Lead Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-slate-200/50"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-3 flex items-center justify-center gap-3">
                <Mail className="h-6 w-6 text-blue-600" />
                Get Your Complete Report! 📊
              </h3>
              <p className="text-slate-600 font-medium">
                FREE personalized study plan + expert tips delivered to your email! 🎁
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="text-sm font-semibold text-slate-700 mb-2 block">
                    First Name *
                  </Label>
                  <Input
                    id="firstName"
                    {...register("firstName")}
                    className="h-12 rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder="Your first name"
                  />
                  {errors.firstName && (
                    <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="lastName" className="text-sm font-semibold text-slate-700 mb-2 block">
                    Last Name *
                  </Label>
                  <Input
                    id="lastName"
                    {...register("lastName")}
                    className="h-12 rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                    placeholder="Your last name"
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="email" className="text-sm font-semibold text-slate-700 mb-2 block">
                  Email Address * 📧
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...register("email")}
                  className="h-12 rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="your.email@example.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm font-semibold text-slate-700 mb-2 block">
                  Phone Number * 📱
                </Label>
                <Input
                  id="phone"
                  {...register("phone")}
                  className="h-12 rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="+1 (555) 123-4567"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="targetCountry" className="text-sm font-semibold text-slate-700 mb-2 block">
                  Dream Study Destination 🌎
                </Label>
                <Input
                  id="targetCountry"
                  {...register("targetCountry")}
                  className="h-12 rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500"
                  placeholder="e.g., USA, Canada, UK, Australia..."
                />
              </div>

              <div>
                <Label htmlFor="comments" className="text-sm font-semibold text-slate-700 mb-2 block">
                  Goals & Questions 💭
                </Label>
                <Textarea
                  id="comments"
                  {...register("comments")}
                  className="min-h-[100px] rounded-xl border-slate-300 focus:border-blue-500 focus:ring-blue-500 resize-none"
                  placeholder="Tell us about your study abroad goals, dream universities, or any questions you have..."
                />
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white text-lg font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  <span className="flex items-center justify-center gap-3">
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending Your Score...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        🚀 SEND MY SCORE & STUDY PLAN!
                      </>
                    )}
                  </span>
                </Button>
              </motion.div>

              <p className="text-center text-sm text-slate-500">
                🔒 Your information is secure and will never be shared. We respect your privacy!
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}