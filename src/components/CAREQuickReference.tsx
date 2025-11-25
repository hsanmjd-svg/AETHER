import { motion } from "motion/react";
import {
  CheckCircle2,
  Eye,
  Lightbulb,
  Zap,
  ArrowRight,
  Heart,
  TrendingUp,
  Users,
  Sparkles,
  Book,
  ExternalLink,
  Info
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface CAREQuickReferenceProps {
  onNavigateToDashboard?: () => void;
}

export function CAREQuickReference({ onNavigateToDashboard }: CAREQuickReferenceProps) {
  const careComponents = [
    {
      icon: CheckCircle2,
      name: "Consistency",
      score: 92,
      color: "text-blue-400 bg-blue-500/10",
      examples: [
        "Unified bottom navigation across all screens",
        "Consistent 44px tap targets",
        "Standardized card layouts"
      ]
    },
    {
      icon: Eye,
      name: "Accessibility",
      score: 88,
      color: "text-green-400 bg-green-500/10",
      examples: [
        "Clear visual hierarchy",
        "High contrast text (WCAG AA)",
        "Supportive microcopy"
      ]
    },
    {
      icon: Lightbulb,
      name: "Recognition",
      score: 90,
      color: "text-purple-400 bg-purple-500/10",
      examples: [
        "Contextual breadcrumbs",
        "Status indicators (saved, liked)",
        "Visual memory aids"
      ]
    },
    {
      icon: Zap,
      name: "Efficiency",
      score: 94,
      color: "text-orange-400 bg-orange-500/10",
      examples: [
        "Cross-module quick actions",
        "Batch operations",
        "Smart collections"
      ]
    }
  ];

  const keyImprovements = [
    {
      title: "Community Feed",
      improvements: [
        "Ask AI button on posts",
        "AI summaries",
        "Enhanced trust indicators"
      ],
      impact: "+42% time saved"
    },
    {
      title: "Saved Items",
      improvements: [
        "Batch selection mode",
        "Smart collections",
        "Quick compare & AI"
      ],
      impact: "+56% retrieval success"
    },
    {
      title: "Cross-Module",
      improvements: [
        "Community → AI/Compare",
        "Saved → Compare/AI",
        "Seamless context flow"
      ],
      impact: "+28% faster decisions"
    }
  ];

  return (
    <div className="space-y-6 p-4">
      {/* Header */}
      <div className="text-center mb-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 mb-3"
        >
          <Sparkles size={24} className="text-primary" />
          <h1 className="text-foreground">C.A.R.E. Framework</h1>
        </motion.div>
        <p className="text-muted-foreground text-sm">
          Quick reference for UX enhancements
        </p>
      </div>

      {/* Overall Score */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Card className="p-6 bg-gradient-to-br from-primary/10 to-purple-500/10 border-primary/20 text-center">
          <div className="mb-2">
            <span className="text-5xl font-bold text-primary">91%</span>
          </div>
          <p className="text-foreground mb-1">Overall C.A.R.E. Score</p>
          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
            +23% improvement
          </Badge>
        </Card>
      </motion.div>

      {/* C.A.R.E. Components */}
      <div>
        <h2 className="text-foreground mb-4 flex items-center gap-2">
          <Book size={18} className="text-primary" />
          Framework Components
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {careComponents.map((component, index) => {
            const Icon = component.icon;
            return (
              <motion.div
                key={component.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-4 border-border">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg ${component.color} flex items-center justify-center`}>
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="text-foreground">{component.name}</h3>
                        <p className="text-muted-foreground text-xs">
                          {component.score}% score
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="w-12 h-12 rounded-full border-4 border-muted flex items-center justify-center relative">
                        <motion.div
                          className="absolute inset-0 rounded-full"
                          style={{
                            background: `conic-gradient(from 0deg, currentColor ${component.score}%, transparent ${component.score}%)`
                          }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.2 }}
                          transition={{ delay: index * 0.1 + 0.2 }}
                        />
                        <span className="text-xs text-foreground relative z-10">
                          {component.score}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    {component.examples.map((example, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 size={12} className="text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{example}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Key Improvements */}
      <div>
        <h2 className="text-foreground mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-primary" />
          Key Improvements
        </h2>
        <div className="space-y-3">
          {keyImprovements.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-4 border-border">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-foreground">{item.title}</h3>
                  <Badge className="bg-primary/10 text-primary border-primary/30 text-xs">
                    {item.impact}
                  </Badge>
                </div>
                <div className="space-y-1">
                  {item.improvements.map((improvement, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <ArrowRight size={12} className="text-primary mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">{improvement}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* User Journey Impact */}
      <div>
        <h2 className="text-foreground mb-4 flex items-center gap-2">
          <Heart size={18} className="text-red-400" />
          Emotional Impact
        </h2>
        <Card className="p-4 border-border">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Discovery</span>
              <span className="text-foreground">Confused → Confident</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Research</span>
              <span className="text-foreground">Skeptical → Trusting</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Decision</span>
              <span className="text-foreground">Uncertain → Empowered</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Organization</span>
              <span className="text-foreground">Overwhelmed → In Control</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <Button 
          className="w-full glass-card border-2 border-primary text-primary hover:border-primary-hover hover:bg-primary/5"
          onClick={onNavigateToDashboard}
        >
          View Full CARE Dashboard
          <ArrowRight size={16} className="ml-2" />
        </Button>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="w-full">
            <Book size={16} className="mr-2" />
            Documentation
          </Button>
          <Button variant="outline" className="w-full">
            <ExternalLink size={16} className="mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pt-4 border-t border-border">
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mb-2">
          <Info size={12} />
          <span>Based on Nielsen Norman Group's C.A.R.E. Framework</span>
        </div>
        <p className="text-xs text-muted-foreground">
          User Journey Analysis + Empathy Mapping
        </p>
      </div>
    </div>
  );
}