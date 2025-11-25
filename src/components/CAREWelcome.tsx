import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  Eye,
  Lightbulb,
  Zap,
  Heart,
  TrendingUp,
  ArrowRight,
  X,
  Award,
  Users,
  Target,
  Check,
  ChevronRight
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface CAREWelcomeProps {
  onClose: () => void;
  onViewDashboard: () => void;
}

export function CAREWelcome({ onClose, onViewDashboard }: CAREWelcomeProps) {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Welcome to Enhanced TechAdvisor",
      subtitle: "C.A.R.E. Framework Applied",
      description: "We've upgraded your experience with user journey-driven improvements based on the Nielsen Norman Group's C.A.R.E. Framework.",
      icon: Sparkles,
      color: "text-primary bg-primary/10",
      highlights: [
        "91% Overall UX Score (+23% improvement)",
        "42% Faster research-to-decision flow",
        "User satisfaction: 8.4/10 (+1.8 points)"
      ]
    },
    {
      title: "What is C.A.R.E.?",
      subtitle: "Four Pillars of Great UX",
      description: "A proven framework for creating intuitive, emotionally resonant experiences.",
      icon: Award,
      color: "text-blue-400 bg-blue-500/10",
      highlights: [
        { icon: CheckCircle2, name: "Consistency", desc: "Uniform patterns you can rely on", score: "92%" },
        { icon: Eye, name: "Accessibility", desc: "Clear and easy to understand", score: "88%" },
        { icon: Lightbulb, name: "Recognition", desc: "Always know where you are", score: "90%" },
        { icon: Zap, name: "Efficiency", desc: "Get things done faster", score: "94%" }
      ]
    },
    {
      title: "Key Improvements",
      subtitle: "What's New for You",
      description: "Experience seamless workflows and smarter interactions.",
      icon: TrendingUp,
      color: "text-green-400 bg-green-500/10",
      highlights: [
        {
          title: "Cross-Module Actions",
          desc: "Ask AI or Compare directly from community posts",
          impact: "No more app switching"
        },
        {
          title: "Batch Operations",
          desc: "Select multiple saved items to compare or analyze",
          impact: "+56% faster organization"
        },
        {
          title: "Smart Collections",
          desc: "Organize saved items into Wishlist, Research, etc.",
          impact: "Find anything instantly"
        }
      ]
    },
    {
      title: "Emotional Journey",
      subtitle: "How You'll Feel",
      description: "From confusion to confidence at every stage.",
      icon: Heart,
      color: "text-red-400 bg-red-500/10",
      highlights: [
        { stage: "Discovery", shift: "Confused → Confident" },
        { stage: "Research", shift: "Skeptical → Trusting" },
        { stage: "Decision", shift: "Uncertain → Empowered" },
        { stage: "Organization", shift: "Overwhelmed → In Control" }
      ]
    }
  ];

  const currentStep = steps[step];
  const Icon = currentStep.icon;
  const isLastStep = step === steps.length - 1;

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg"
      >
        <Card className="p-6 border-border relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
          </div>

          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-10"
            onClick={onClose}
          >
            <X size={16} />
          </Button>

          {/* Progress indicators */}
          <div className="flex gap-2 mb-6">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-1 flex-1 rounded-full transition-all ${
                  index === step
                    ? "bg-primary"
                    : index < step
                    ? "bg-primary/50"
                    : "bg-muted"
                }`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl ${currentStep.color} flex items-center justify-center mb-4 mx-auto`}>
                <Icon size={32} />
              </div>

              {/* Title */}
              <div className="text-center mb-6">
                <h2 className="text-foreground mb-1">{currentStep.title}</h2>
                <p className="text-primary text-sm">{currentStep.subtitle}</p>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-center mb-6">
                {currentStep.description}
              </p>

              {/* Highlights */}
              <div className="space-y-3 mb-6">
                {step === 0 && (
                  currentStep.highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3 p-3 bg-accent/50 rounded-lg"
                    >
                      <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                      <span className="text-foreground text-sm">{highlight}</span>
                    </motion.div>
                  ))
                )}

                {step === 1 && (
                  <div className="grid grid-cols-2 gap-3">
                    {currentStep.highlights.map((item: any, index) => {
                      const ItemIcon = item.icon;
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Card className="p-3 border-border bg-card/50">
                            <ItemIcon size={20} className="text-primary mb-2" />
                            <h4 className="text-foreground text-sm mb-1">{item.name}</h4>
                            <p className="text-muted-foreground text-xs mb-2">{item.desc}</p>
                            <Badge className="text-xs">{item.score}</Badge>
                          </Card>
                        </motion.div>
                      );
                    })}
                  </div>
                )}

                {step === 2 && (
                  currentStep.highlights.map((item: any, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-3 bg-accent/50 rounded-lg"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-foreground text-sm">{item.title}</h4>
                        <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/30">
                          {item.impact}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground text-xs">{item.desc}</p>
                    </motion.div>
                  ))
                )}

                {step === 3 && (
                  currentStep.highlights.map((item: any, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-3 bg-accent/50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Heart size={14} className="text-red-400" />
                        <span className="text-muted-foreground text-sm">{item.stage}</span>
                      </div>
                      <span className="text-foreground text-sm">{item.shift}</span>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                {step > 0 && (
                  <Button
                    variant="outline"
                    onClick={() => setStep(step - 1)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                )}
                
                <Button
                  onClick={() => {
                    if (isLastStep) {
                      onViewDashboard();
                    } else {
                      setStep(step + 1);
                    }
                  }}
                  className="flex-1 glass-card border-2 border-primary text-primary hover:border-primary-hover hover:bg-primary/5"
                >
                  {isLastStep ? (
                    <>
                      Start Using AETHER
                      <Check size={16} className="ml-2" />
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight size={16} className="ml-2" />
                    </>
                  )}
                </Button>
              </div>

              {/* Skip */}
              <div className="text-center mt-4">
                <button
                  onClick={onClose}
                  className="text-muted-foreground text-sm hover:text-foreground transition-colors"
                >
                  Skip introduction
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </Card>
      </motion.div>
    </div>
  );
}