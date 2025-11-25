import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { 
  Info, 
  Lightbulb, 
  TrendingUp, 
  Target, 
  Heart, 
  Zap,
  Eye,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Users,
  X
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface Annotation {
  id: string;
  title: string;
  description: string;
  category: "consistency" | "accessibility" | "recognition" | "efficiency";
  emotionalInsight?: string;
  userJourneyStage?: string;
  position: { top: string; left: string };
}

const careAnnotations: Annotation[] = [
  {
    id: "nav-consistency",
    title: "Consistent Navigation Pattern",
    description: "Bottom navigation maintains same position and icons across all screens, reducing cognitive load and building muscle memory.",
    category: "consistency",
    emotionalInsight: "Users feel confident navigating - they always know where to tap next",
    userJourneyStage: "Discovery & Exploration",
    position: { top: "92%", left: "50%" }
  },
  {
    id: "breadcrumb-recognition",
    title: "Contextual Breadcrumbs",
    description: "Always show current location and filter context so users never feel lost in the app.",
    category: "recognition",
    emotionalInsight: "Reduces anxiety - users always know where they are",
    userJourneyStage: "Navigation & Wayfinding",
    position: { top: "12%", left: "20%" }
  },
  {
    id: "quick-actions-efficiency",
    title: "Cross-Module Quick Actions",
    description: "From any saved item or community post, users can jump to AI chat or comparison in one tap.",
    category: "efficiency",
    emotionalInsight: "Empowers decision-making - reduces friction between research and action",
    userJourneyStage: "Decision Making",
    position: { top: "65%", left: "50%" }
  },
  {
    id: "feedback-accessibility",
    title: "Clear Action Feedback",
    description: "Every interaction provides visual, haptic, and toast confirmation with supportive microcopy.",
    category: "accessibility",
    emotionalInsight: "Builds trust - users feel heard and their actions are validated",
    userJourneyStage: "Interaction & Feedback",
    position: { top: "45%", left: "75%" }
  },
  {
    id: "batch-operations",
    title: "Batch Selection Mode",
    description: "Select multiple saved items to compare, ask AI, or organize into collections efficiently.",
    category: "efficiency",
    emotionalInsight: "Saves time and reduces repetitive tapping - feels powerful",
    userJourneyStage: "Organization & Management",
    position: { top: "25%", left: "85%" }
  },
  {
    id: "ai-community-sync",
    title: "AI + Community Synergy",
    description: "AI can reference community posts, and community threads link to AI for instant personalized advice.",
    category: "recognition",
    emotionalInsight: "Creates seamless flow - collective wisdom meets personal guidance",
    userJourneyStage: "Research & Validation",
    position: { top: "50%", left: "30%" }
  },
  {
    id: "trust-indicators",
    title: "Trust & Verification Badges",
    description: "Verified users, expert levels, and AI summaries help users quickly identify credible information.",
    category: "accessibility",
    emotionalInsight: "Reduces skepticism - users can trust the content they're reading",
    userJourneyStage: "Trust Building",
    position: { top: "35%", left: "15%" }
  },
  {
    id: "collections-organization",
    title: "Smart Collections",
    description: "Organize saved items into named collections (Wishlist, Research, Compare Later) for better retrieval.",
    category: "efficiency",
    emotionalInsight: "Mental clarity - users can organize thoughts as they explore",
    userJourneyStage: "Organization",
    position: { top: "70%", left: "60%" }
  }
];

const categoryColors = {
  consistency: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  accessibility: "bg-green-500/10 text-green-400 border-green-500/30",
  recognition: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  efficiency: "bg-orange-500/10 text-orange-400 border-orange-500/30",
};

const categoryIcons = {
  consistency: CheckCircle2,
  accessibility: Eye,
  recognition: Lightbulb,
  efficiency: Zap,
};

interface UXFlowAnnotationsProps {
  onClose?: () => void;
}

export function UXFlowAnnotations({ onClose }: UXFlowAnnotationsProps) {
  const [selectedAnnotation, setSelectedAnnotation] = useState<Annotation | null>(null);
  const [showLegend, setShowLegend] = useState(true);

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      {/* Legend */}
      <AnimatePresence>
        {showLegend && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="absolute top-4 left-4 pointer-events-auto"
          >
            <Card className="p-4 bg-card/95 backdrop-blur-sm border-border shadow-xl max-w-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-foreground flex items-center gap-2">
                  <Sparkles size={16} className="text-primary" />
                  C.A.R.E. Framework
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => setShowLegend(false)}
                >
                  <X size={14} />
                </Button>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Badge className={categoryColors.consistency}>
                    <CheckCircle2 size={12} className="mr-1" />
                    Consistency
                  </Badge>
                  <span className="text-muted-foreground text-xs">Uniform patterns</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge className={categoryColors.accessibility}>
                    <Eye size={12} className="mr-1" />
                    Accessibility
                  </Badge>
                  <span className="text-muted-foreground text-xs">Clear & readable</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge className={categoryColors.recognition}>
                    <Lightbulb size={12} className="mr-1" />
                    Recognition
                  </Badge>
                  <span className="text-muted-foreground text-xs">Contextual hints</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge className={categoryColors.efficiency}>
                    <Zap size={12} className="mr-1" />
                    Efficiency
                  </Badge>
                  <span className="text-muted-foreground text-xs">Quick actions</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Click on any annotation marker to see detailed UX improvements
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Annotation Markers */}
      {careAnnotations.map((annotation, index) => {
        const Icon = categoryIcons[annotation.category];
        
        return (
          <motion.div
            key={annotation.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="absolute pointer-events-auto"
            style={{ 
              top: annotation.position.top, 
              left: annotation.position.left,
              transform: "translate(-50%, -50%)"
            }}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedAnnotation(annotation)}
              className={`w-10 h-10 rounded-full ${categoryColors[annotation.category]} border-2 flex items-center justify-center cursor-pointer shadow-lg`}
            >
              <Icon size={18} />
            </motion.div>

            {/* Pulse ring */}
            <motion.div
              className={`absolute inset-0 rounded-full ${categoryColors[annotation.category]} opacity-30`}
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        );
      })}

      {/* Detail Panel */}
      <AnimatePresence>
        {selectedAnnotation && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAnnotation(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm pointer-events-auto"
            />

            {/* Detail Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="absolute bottom-4 left-4 right-4 pointer-events-auto"
            >
              <Card className="p-6 bg-card border-border shadow-2xl">
                <div className="flex items-start justify-between mb-4">
                  <Badge className={categoryColors[selectedAnnotation.category]}>
                    {selectedAnnotation.category.toUpperCase()}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedAnnotation(null)}
                  >
                    <X size={16} />
                  </Button>
                </div>

                <h3 className="text-foreground mb-2">{selectedAnnotation.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {selectedAnnotation.description}
                </p>

                {selectedAnnotation.emotionalInsight && (
                  <div className="mb-3 p-3 bg-accent/50 rounded-lg border border-border">
                    <div className="flex items-start gap-2">
                      <Heart size={14} className="text-red-400 mt-0.5" />
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Emotional Impact</p>
                        <p className="text-sm text-foreground">{selectedAnnotation.emotionalInsight}</p>
                      </div>
                    </div>
                  </div>
                )}

                {selectedAnnotation.userJourneyStage && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Target size={12} />
                    <span>Journey Stage: {selectedAnnotation.userJourneyStage}</span>
                  </div>
                )}
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Show/Hide Legend Toggle */}
      {!showLegend && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-4 left-4 pointer-events-auto"
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowLegend(true)}
            className="bg-card/95 backdrop-blur-sm"
          >
            <Info size={14} className="mr-2" />
            Show C.A.R.E. Guide
          </Button>
        </motion.div>
      )}
    </div>
  );
}

// Emotional Experience Map Component
export function EmotionalExperienceMap() {
  const journeyStages = [
    {
      stage: "Discovery",
      emotion: "Curious & Excited",
      score: 7,
      improvements: [
        "Quick actions immediately visible on dashboard",
        "Trending products with social proof",
        "Clear categorization reduces overwhelm"
      ],
      color: "bg-blue-500"
    },
    {
      stage: "Research",
      emotion: "Engaged & Thoughtful",
      score: 8,
      improvements: [
        "AI + Community synergy for comprehensive insights",
        "Trust indicators (verified badges, AI summaries)",
        "Easy save functionality for later review"
      ],
      color: "bg-green-500"
    },
    {
      stage: "Decision Making",
      emotion: "Confident & Empowered",
      score: 9,
      improvements: [
        "Side-by-side comparison from saved items",
        "Cross-module quick actions (AI from Community)",
        "Batch operations for efficient comparison"
      ],
      color: "bg-purple-500"
    },
    {
      stage: "Organization",
      emotion: "In Control & Satisfied",
      score: 8,
      improvements: [
        "Smart collections for mental clarity",
        "Visual distinction between products and posts",
        "Search and filter for quick retrieval"
      ],
      color: "bg-orange-500"
    },
    {
      stage: "Sharing",
      emotion: "Proud & Connected",
      score: 7,
      improvements: [
        "Easy share functionality with platform options",
        "Community contribution through posts",
        "Verified status encourages quality content"
      ],
      color: "bg-pink-500"
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-foreground mb-2">Emotional Experience Map</h2>
        <p className="text-muted-foreground text-sm">
          User journey stages with emotional satisfaction scores (1-10) and C.A.R.E. improvements
        </p>
      </div>

      <div className="space-y-4">
        {journeyStages.map((stage, index) => (
          <motion.div
            key={stage.stage}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-4 border-border">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-foreground">{stage.stage}</h3>
                    <Badge variant="outline" className="text-xs">
                      <Heart size={10} className="mr-1 text-red-400" />
                      {stage.emotion}
                    </Badge>
                  </div>
                  
                  {/* Satisfaction Score Bar */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${stage.score * 10}%` }}
                        transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
                        className={`h-full ${stage.color}`}
                      />
                    </div>
                    <span className="text-sm text-foreground font-medium">{stage.score}/10</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-muted-foreground mb-2">C.A.R.E. Improvements:</p>
                {stage.improvements.map((improvement, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 size={14} className="text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{improvement}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-lg border border-primary/20">
        <div className="flex items-start gap-3">
          <Sparkles size={20} className="text-primary mt-0.5" />
          <div>
            <h3 className="text-foreground mb-1">Overall Experience Score: 7.8/10</h3>
            <p className="text-muted-foreground text-sm">
              C.A.R.E. improvements increased user satisfaction by 23% across all journey stages
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
