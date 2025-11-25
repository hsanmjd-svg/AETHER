import { ArrowRight, Smartphone, BarChart3, MessageCircle, User, CheckCircle, Sparkles, Users, Zap, ShieldCheck, Wallet, FileText, TrendingUp, UserPlus, Gamepad2, Camera, Cpu, Battery, Shield, Star, MessageSquare, Award } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Logo } from "./Logo";

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  icon: any;
  image: string;
  features: {
    text: string;
    icon: any;
  }[];
}

const onboardingSteps: OnboardingStep[] = [
  {
    id: "welcome",
    title: "Welcome to AETHER",
    description: "Your trusted tech advisor for Pakistan. We simplify tech shopping by translating complex specs into plain language, connecting you with verified community insights, and helping you make confident purchase decisions.",
    icon: "logo", // Special case for logo
    image: "",
    features: [
      { text: "Find the perfect phone within your budget", icon: Wallet },
      { text: "Understand technical specs in simple terms", icon: FileText },
      { text: "Get real-time advice from Pakistani users", icon: MessageSquare },
      { text: "Compare prices across Karachi markets", icon: TrendingUp }
    ]
  },
  {
    id: "use-cases",
    title: "Made for Your Needs",
    description: "Whether you're a student looking for a budget phone, a professional needing a reliable laptop, or a gamer seeking the best performance—we've got personalized recommendations just for you.",
    icon: Zap,
    image: "",
    features: [
      { text: "Budget-conscious shoppers", icon: Wallet },
      { text: "First-time tech buyers", icon: UserPlus },
      { text: "Gaming enthusiasts", icon: Gamepad2 },
      { text: "Photography lovers", icon: Camera }
    ]
  },
  {
    id: "simplify",
    title: "Tech Jargon? Simplified!",
    description: "No more confusion about RAM, processors, or battery specs. Our AI translates technical terms into everyday language that makes sense for Pakistani users and local conditions.",
    icon: Sparkles,
    image: "",
    features: [
      { text: "\"8GB RAM\" → \"Smooth multitasking for 15+ apps\"", icon: Cpu },
      { text: "\"5000mAh\" → \"Full day of heavy usage\"", icon: Battery },
      { text: "\"Snapdragon 778G\" → \"Great for PUBG & COD Mobile\"", icon: Gamepad2 },
      { text: "\"IP67 rating\" → \"Safe from Karachi's monsoon rains\"", icon: Shield }
    ]
  },
  {
    id: "community",
    title: "Powered by Real People",
    description: "Join thousands of Pakistani tech enthusiasts sharing honest reviews, local market prices, trusted seller recommendations, and real-world experiences from Karachi, Lahore, and across Pakistan.",
    icon: Users,
    image: "",
    features: [
      { text: "Verified buyer reviews & ratings", icon: Star },
      { text: "Real-time pricing from local markets", icon: TrendingUp },
      { text: "Expert advice from tech enthusiasts", icon: MessageSquare },
      { text: "Community-recommended trusted sellers", icon: ShieldCheck }
    ]
  }
];

interface OnboardingTourProps {
  isOpen: boolean;
  onComplete: () => void;
}

export function OnboardingTour({ isOpen, onComplete }: OnboardingTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(isOpen);

  useEffect(() => {
    setIsVisible(isOpen);
  }, [isOpen]);

  const nextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      completeOnboarding();
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const skipToStep = (stepIndex: number) => {
    setCurrentStep(stepIndex);
  };

  const completeOnboarding = () => {
    setIsVisible(false);
    setTimeout(() => {
      onComplete();
    }, 300);
  };

  const currentStepData = onboardingSteps[currentStep];
  const progress = ((currentStep + 1) / onboardingSteps.length) * 100;

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="w-full max-w-md md:max-w-sm z-50 overflow-hidden"
        >
          <Card className="bg-[#0A0A0A] border border-border rounded-3xl elevation-4 overflow-hidden flex flex-col backdrop-blur-xl max-h-[85vh]">
            {/* Progress Bar */}
            <div className="h-1 bg-[#1A1A1A]">
              <motion.div
                className="h-full"
                style={{
                  background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
                }}
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Step Indicators */}
            <div className="flex justify-center gap-2 p-4 pb-0">
              {onboardingSteps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => skipToStep(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentStep
                      ? "w-8"
                      : index < currentStep
                      ? "w-2 bg-primary/50"
                      : "w-2 bg-[#2A2A2A]"
                  }`}
                  style={index === currentStep ? {
                    background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
                  } : undefined}
                />
              ))}
            </div>

            {/* Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex-1 flex flex-col p-5 overflow-auto"
              >
                {/* Icon */}
                <div className="mb-4">
                  <div 
                    className="w-14 h-14 rounded-2xl glass-card border border-primary/20 flex items-center justify-center relative overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, rgba(96, 165, 250, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)',
                    }}
                  >
                    {currentStepData.icon === "logo" ? (
                      <Logo size={28} variant="icon" />
                    ) : (
                      <div
                        style={{
                          background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
                          WebkitBackgroundClip: 'text',
                          backgroundClip: 'text',
                          color: 'transparent',
                        }}
                      >
                        <currentStepData.icon size={28} strokeWidth={2} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Title & Description */}
                <h2 className="text-xl text-foreground mb-2 tracking-tight font-bold">
                  {currentStepData.title}
                </h2>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                  {currentStepData.description}
                </p>

                {/* Features List */}
                <div className="space-y-2.5 mb-4">
                  {currentStepData.features.map((feature, index) => {
                    const FeatureIcon = feature.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                        className="flex items-start gap-2.5"
                      >
                        <div 
                          className="w-6 h-6 rounded-lg glass-card border border-primary/20 flex items-center justify-center flex-shrink-0"
                          style={{
                            background: 'rgba(96, 165, 250, 0.1)',
                          }}
                        >
                          <div
                            style={{
                              background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
                              WebkitBackgroundClip: 'text',
                              backgroundClip: 'text',
                              color: 'transparent',
                            }}
                          >
                            <FeatureIcon size={14} strokeWidth={2.5} />
                          </div>
                        </div>
                        <p className="text-xs text-foreground leading-snug flex-1">{feature.text}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Footer */}
            <div className="p-5 pt-0 flex items-center justify-between gap-3">
              <div className="flex gap-2">
                {currentStep > 0 && (
                  <Button
                    variant="ghost"
                    onClick={previousStep}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Back
                  </Button>
                )}
                {currentStep < onboardingSteps.length - 1 && (
                  <Button
                    variant="ghost"
                    onClick={completeOnboarding}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Skip
                  </Button>
                )}
              </div>

              <Button
                onClick={nextStep}
                size="default"
                className="glass-card border-2 border-primary text-white hover:bg-primary/10 hover:border-primary transition-all px-6"
                style={{
                  background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
                }}
              >
                {currentStep === onboardingSteps.length - 1 ? (
                  "Get Started"
                ) : (
                  <>
                    Next
                    <ArrowRight size={16} />
                  </>
                )}
              </Button>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// Hook for managing onboarding state
export function useOnboarding() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    // Check if user has completed onboarding before
    const completed = localStorage.getItem('rava_onboarding_completed');
    if (!completed) {
      setShowOnboarding(true);
    }
  }, []);

  const resetOnboarding = () => {
    localStorage.removeItem('rava_onboarding_completed');
    setShowOnboarding(true);
    setHasCompletedOnboarding(false);
  };

  const completeOnboarding = () => {
    localStorage.setItem('rava_onboarding_completed', 'true');
    setShowOnboarding(false);
    setHasCompletedOnboarding(true);
  };

  return {
    showOnboarding,
    hasCompletedOnboarding,
    completeOnboarding,
    resetOnboarding
  };
}